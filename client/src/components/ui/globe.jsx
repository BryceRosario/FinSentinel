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

// 🔥 Dynamic arcs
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
            color="#ff6b00"
            lineWidth={2}
            transparent
            opacity={0.9}
          />
        );
      })}
    </>
  );
}

function Earth({ routes }) {
  const earthRef = useRef();
  const cloudsRef = useRef();

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return {
      earth: loader.load("/earth.jpg"),
      night: loader.load("/earth-night.jpg"),
      clouds: loader.load("/earth-clouds.png"),
    };
  }, []);

  useFrame(() => {
    earthRef.current.rotation.y += 0.002;
    cloudsRef.current.rotation.y += 0.003;
  });

  return (
    <>
      {/* 🌍 EARTH */}
      <Sphere ref={earthRef} args={[2.5, 64, 64]}>
        <meshStandardMaterial
          map={textures.earth}
          emissiveMap={textures.night}
          emissive={new THREE.Color("#ffffff")}
          emissiveIntensity={0.6}
        />
      </Sphere>

      {/* ☁️ CLOUDS */}
      <Sphere ref={cloudsRef} args={[2.55, 64, 64]}>
        <meshStandardMaterial
          map={textures.clouds}
          transparent
          opacity={0.4}
        />
      </Sphere>

      {/* 🔥 Dynamic fraud arcs */}
      <FraudArcs routes={routes} />
    </>
  );
}

// 🔥 MAIN EXPORT
export default function Globe({ routes = [] }) {
  return (
    <div className="h-[500px] w-full">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 3, 5]} intensity={2} />

        <Earth routes={routes} />

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}