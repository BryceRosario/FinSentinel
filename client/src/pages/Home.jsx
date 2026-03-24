import { useState, useEffect } from "react";
import GlobeDemo from "../components/ui/GlobeDemo";
import {
  RiShieldFlashFill,
  RiRadarFill,
  RiBarChartBoxFill,
  RiAlertFill,
} from "react-icons/ri";

const stats = [
  { label: "Threats Blocked", value: "2.4M+", icon: RiShieldFlashFill, color: "#f97316" },
  { label: "Detection Rate", value: "99.7%", icon: RiRadarFill, color: "#22c55e" },
  { label: "Transactions Scanned", value: "14.8M", icon: RiBarChartBoxFill, color: "#60a5fa" },
  { label: "Active Alerts", value: "142", icon: RiAlertFill, color: "#f43f5e" },
];

function Home() {
  const [routes, setRoutes] = useState([]);
  const [attackCount, setAttackCount] = useState(0);

  const getRandomCoord = () => ({
    lat: Math.random() * 180 - 90,
    lng: Math.random() * 360 - 180,
  });

  const handleSimulate = () => {
    const from = getRandomCoord();
    const to = getRandomCoord();
    setRoutes((prev) => [...prev.slice(-15), { from: [from.lat, from.lng], to: [to.lat, to.lng] }]);
    setAttackCount((c) => c + 1);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const from = getRandomCoord();
      const to = getRandomCoord();
      setRoutes((prev) => [...prev.slice(-15), { from: [from.lat, from.lng], to: [to.lat, to.lng] }]);
      setAttackCount((c) => c + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen text-white p-6 lg:p-10">

      {/* Hero Section */}
      <div className="text-center mb-12 pt-4">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
          style={{
            background: "rgba(249,115,22,0.1)",
            border: "1px solid rgba(249,115,22,0.25)",
            color: "#fb923c",
          }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-400"></span>
          </span>
          Live Fraud Intelligence — Powered by AI
        </div>

        <h1
          className="text-5xl lg:text-7xl font-black tracking-tight mb-5 leading-none"
          style={{
            background: "linear-gradient(135deg, #fff 0%, #fb923c 40%, #f472b6 80%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Fin<span style={{ fontStyle: "italic" }}>Sentinel</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed mb-8">
          Enterprise-grade AI fraud detection with real-time global transaction
          intelligence and graph neural network analysis.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <button
            onClick={handleSimulate}
            className="group relative flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #ef4444, #dc2626)",
              boxShadow: "0 0 25px rgba(239,68,68,0.4), 0 4px 15px rgba(0,0,0,0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                "0 0 40px rgba(239,68,68,0.6), 0 4px 20px rgba(0,0,0,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow =
                "0 0 25px rgba(239,68,68,0.4), 0 4px 15px rgba(0,0,0,0.3)";
            }}
          >
            <RiAlertFill className="text-base animate-pulse" />
            Simulate Fraud Attack
          </button>

          <div
            className="px-5 py-3 rounded-xl text-sm font-semibold text-orange-300"
            style={{
              background: "rgba(249,115,22,0.08)",
              border: "1px solid rgba(249,115,22,0.2)",
            }}
          >
            {attackCount} attacks simulated
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 max-w-4xl mx-auto">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="p-4 rounded-2xl text-center transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              backdropFilter: "blur(12px)",
            }}
          >
            <Icon className="text-2xl mx-auto mb-1" style={{ color }} />
            <p className="text-xl font-black text-white">{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Globe */}
      <div className="max-w-5xl mx-auto">
        <div
          className="rounded-3xl overflow-hidden relative"
          style={{
            background: "linear-gradient(135deg, rgba(17,28,68,0.9), rgba(8,15,31,0.9))",
            border: "1px solid rgba(249,115,22,0.15)",
            boxShadow:
              "0 0 60px rgba(249,115,22,0.08), 0 25px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Card header */}
          <div
            className="flex items-center justify-between px-6 py-4"
            style={{ borderBottom: "1px solid rgba(249,115,22,0.1)" }}
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: "#f97316",
                  boxShadow: "0 0 8px rgba(249,115,22,0.8)",
                }}
              />
              <span className="text-sm font-semibold text-orange-300 tracking-wider uppercase text-xs">
                Global Threat Map — Live
              </span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
          </div>

          <GlobeDemo routes={routes} />
        </div>
      </div>
    </div>
  );
}

export default Home;