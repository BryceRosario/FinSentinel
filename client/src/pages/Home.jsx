import { useState, useEffect } from "react";
import GlobeDemo from "../components/ui/GlobeDemo";

function Home() {
  const [routes, setRoutes] = useState([]);

  // 🌍 Generate random coordinates
  const getRandomCoord = () => ({
    lat: Math.random() * 180 - 90,
    lng: Math.random() * 360 - 180,
  });

  // 🔥 Manual simulate button
  const handleSimulate = () => {
    const from = getRandomCoord();
    const to = getRandomCoord();

    const newRoute = {
      from: [from.lat, from.lng],
      to: [to.lat, to.lng],
    };

    setRoutes((prev) => [
      ...prev.slice(-15), // keep last 15 arcs (performance)
      newRoute,
    ]);
  };

  // ⚡ AUTO LIVE FRAUD STREAM (OPTIONAL 🔥)
  useEffect(() => {
    const interval = setInterval(() => {
      const from = getRandomCoord();
      const to = getRandomCoord();

      const newRoute = {
        from: [from.lat, from.lng],
        to: [to.lat, to.lng],
      };

      setRoutes((prev) => [
        ...prev.slice(-15),
        newRoute,
      ]);
    }, 3000); // every 3 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1426] text-white">

      {/* HERO */}
      <div className="flex flex-col items-center text-center mt-10">

        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-orange-400 to-pink-500 text-transparent bg-clip-text">
          FinSentinel 🚀
        </h1>

        <p className="text-gray-400 mt-3 text-lg max-w-xl">
          AI-powered fraud detection with real-time global transaction intelligence
        </p>

        {/* BUTTON */}
        <button
          onClick={handleSimulate}
          className="mt-6 bg-red-500 px-5 py-2 rounded-lg hover:bg-red-600 shadow-[0_0_15px_rgba(255,0,0,0.4)]"
        >
          🚨 Simulate Fraud Attack
        </button>

      </div>

      {/* GLOBE CARD */}
      <div className="flex justify-center mt-12 px-6">
        <div className="w-full max-w-4xl bg-[#111C44] rounded-2xl shadow-lg p-4 shadow-[0_0_25px_rgba(255,115,0,0.2)]">

          {/* 🌍 Dynamic Globe */}
          <GlobeDemo routes={routes} />

        </div>
      </div>

    </div>
  );
}

export default Home;