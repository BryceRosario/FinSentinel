import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { Sphere, OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";

// Convert lat/lng → 3D
function latLngToVector3(lat, lng, radius = 2.5) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Create curved arc
function createArc(start, end) {
  const mid = start.clone().add(end).multiplyScalar(0.5);
  mid.normalize().multiplyScalar(3.2);
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  return curve.getPoints(50);
}

// Dynamic arcs — unchanged logic, upgraded color
function FraudArcs({ routes }) {
  return (
    <>
      {routes.map((route, i) => {
        const start = latLngToVector3(...route.from);
        const end = latLngToVector3(...route.to);
        const points = createArc(start, end);
        return (
          <Line
            key={i}
            points={points}
            color="#f97316"
            lineWidth={1.8}
            transparent
            opacity={0.85}
          />
        );
      })}
    </>
  );
}

function Earth({ routes }) {
  const earthRef = useRef();
  const cloudsRef = useRef();
  const atmosphereRef = useRef();

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return {
      earth: loader.load("/earth.jpg"),
      night: loader.load("/earth-night.jpg"),
      clouds: loader.load("/earth-clouds.png"),
    };
  }, []);

  useFrame(() => {
    if (earthRef.current) earthRef.current.rotation.y += 0.002;
    if (cloudsRef.current) cloudsRef.current.rotation.y += 0.003;
    if (atmosphereRef.current) atmosphereRef.current.rotation.y += 0.001;
  });

  return (
    <>
      {/* Earth */}
      <Sphere ref={earthRef} args={[2.5, 64, 64]}>
        <meshStandardMaterial
          map={textures.earth}
          emissiveMap={textures.night}
          emissive={new THREE.Color("#ffffff")}
          emissiveIntensity={0.55}
        />
      </Sphere>

      {/* Clouds */}
      <Sphere ref={cloudsRef} args={[2.55, 64, 64]}>
        <meshStandardMaterial
          map={textures.clouds}
          transparent
          opacity={0.35}
        />
      </Sphere>

      {/* Atmosphere glow ring */}
      <Sphere ref={atmosphereRef} args={[2.65, 64, 64]}>
        <meshPhongMaterial
          color={new THREE.Color("#f97316")}
          transparent
          opacity={0.035}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Fraud arcs */}
      <FraudArcs routes={routes} />
    </>
  );
}

export default function Globe({ routes = [] }) {
  return (
    <div className="h-[500px] w-full">
      <Canvas
        camera={{ position: [0, 0, 6] }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.45} color="#334466" />
        <directionalLight position={[5, 3, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-4, -2, -3]} intensity={0.4} color="#3b82f6" />
        <pointLight position={[0, 5, 0]} intensity={0.3} color="#f97316" />

        <Earth routes={routes} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.4}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}