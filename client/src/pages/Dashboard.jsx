import { useEffect, useState } from "react";
import {
  getTransactions,
  analyzeTransaction,
  generateTransaction,
} from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

import FraudCard from "../components/ui/FraudCard";
import ShapChart from "../components/ui/ShapChart";
import GNNPanel from "../components/ui/GNNPanel";

import {
  RiAlertFill,
  RiShieldCheckFill,
  RiStackFill,
  RiCpuFill,
  RiLoader4Line,
  RiArrowUpLine,
  RiArrowDownLine,
} from "react-icons/ri";

// --- Reusable Glass Card ---
function GlassCard({ children, className = "", style = {}, glow }) {
  return (
    <div
      className={`rounded-2xl transition-all duration-300 ${className}`}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        boxShadow: glow
          ? `0 0 30px ${glow}22, 0 8px 32px rgba(0,0,0,0.4)`
          : "0 8px 32px rgba(0,0,0,0.3)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// --- Custom Tooltip for Charts ---
function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div
        className="px-3 py-2 rounded-xl text-xs text-white"
        style={{
          background: "rgba(15,22,48,0.95)",
          border: "1px solid rgba(249,115,22,0.3)",
          boxShadow: "0 0 20px rgba(249,115,22,0.15)",
        }}
      >
        <p className="text-orange-300 font-bold">{label}</p>
        <p>{payload[0].name}: <span className="text-orange-400 font-bold">{payload[0].value?.toFixed ? payload[0].value.toFixed(2) : payload[0].value}</span></p>
      </div>
    );
  }
  return null;
}

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [result, setResult] = useState(null);
  const [simulating, setSimulating] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getTransactions();
    setTransactions(res.data.data);
  };

  const handleSimulate = async () => {
    setSimulating(true);
    try {
      const gen = await generateTransaction();
      const txn = gen.data.data;

      const enrichedTxn = {
        ...txn,
        shared_device: Math.random() > 0.5,
        shared_ip: Math.random() > 0.5,
        multiple_accounts: Math.random() > 0.5,
        rapid_transactions: Math.random() > 0.5,
      };

      const res = await analyzeTransaction(enrichedTxn);
      setResult(res.data.data);
    } catch (err) {
      console.error(err);
    }
    setSimulating(false);
  };

  const fraudCount = transactions.filter((t) => t.isFraud).length;
  const safeCount = transactions.length - fraudCount;
  const fraudRate =
    transactions.length > 0
      ? ((fraudCount / transactions.length) * 100).toFixed(1)
      : 0;

  const pieData = [
    { name: "Fraud", value: fraudCount },
    { name: "Safe", value: safeCount },
  ];

  const riskData = transactions.map((t, index) => ({
    name: `T${index + 1}`,
    risk: t.riskScore,
  }));

  const kpiCards = [
    {
      label: "Fraud Cases",
      value: fraudCount,
      icon: RiAlertFill,
      color: "#f43f5e",
      glow: "#f43f5e",
      sub: `${fraudRate}% fraud rate`,
      trend: "up",
    },
    {
      label: "Safe Transactions",
      value: safeCount,
      icon: RiShieldCheckFill,
      color: "#22c55e",
      glow: "#22c55e",
      sub: "Verified clean",
      trend: "up",
    },
    {
      label: "Total Scanned",
      value: transactions.length,
      icon: RiStackFill,
      color: "#f97316",
      glow: "#f97316",
      sub: "All time records",
      trend: "up",
    },
  ];

  return (
    <div className="min-h-screen text-white p-6 lg:p-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="text-3xl font-black"
            style={{
              background: "linear-gradient(90deg, #fff, #fb923c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Fraud Intelligence
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Real-time AI-powered transaction monitoring
          </p>
        </div>

        <button
          onClick={handleSimulate}
          disabled={simulating}
          className="group flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold text-sm text-white transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: "linear-gradient(135deg, #ef4444, #dc2626)",
            boxShadow: "0 0 20px rgba(239,68,68,0.35)",
          }}
        >
          {simulating ? (
            <>
              <RiLoader4Line className="text-base animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <RiCpuFill className="text-base group-hover:animate-pulse" />
              Simulate AI Detection
            </>
          )}
        </button>
      </div>

      {/* AI Result Section */}
      {result && (
        <div className="mb-8 space-y-4">
          <FraudCard data={result} />
          <ShapChart explanation={result.explanation} />
          <GNNPanel reasons={result.gnn_reasons} />
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        {kpiCards.map(({ label, value, icon: Icon, color, glow, sub, trend }) => (
          <GlassCard
            key={label}
            glow={glow}
            className="p-5 hover:scale-[1.02] cursor-default"
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: `${color}18`,
                  border: `1px solid ${color}30`,
                }}
              >
                <Icon style={{ color, filter: `drop-shadow(0 0 6px ${color})` }} className="text-lg" />
              </div>
              <div
                className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: trend === "up" ? "rgba(34,197,94,0.1)" : "rgba(244,63,94,0.1)",
                  color: trend === "up" ? "#22c55e" : "#f43f5e",
                }}
              >
                {trend === "up" ? <RiArrowUpLine /> : <RiArrowDownLine />}
                Live
              </div>
            </div>
            <p className="text-3xl font-black text-white mb-1">{value}</p>
            <p className="text-sm font-semibold text-gray-300">{label}</p>
            <p className="text-xs text-gray-600 mt-0.5">{sub}</p>
          </GlassCard>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

        {/* Pie */}
        <GlassCard className="p-6">
          <h3
            className="text-sm font-bold tracking-wider uppercase mb-6"
            style={{ color: "#fb923c" }}
          >
            Fraud Distribution
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                innerRadius={50}
                paddingAngle={3}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                labelLine={false}
              >
                <Cell fill="#f43f5e" />
                <Cell fill="#22c55e" />
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-2">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
              Fraud ({fraudCount})
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
              Safe ({safeCount})
            </div>
          </div>
        </GlassCard>

        {/* Bar */}
        <GlassCard className="p-6">
          <h3
            className="text-sm font-bold tracking-wider uppercase mb-6"
            style={{ color: "#fb923c" }}
          >
            Risk Score Heatmap
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={riskData} barSize={12}>
              <XAxis
                dataKey="name"
                stroke="rgba(255,255,255,0.15)"
                tick={{ fill: "#6b7280", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                stroke="rgba(255,255,255,0.15)"
                tick={{ fill: "#6b7280", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(249,115,22,0.05)" }} />
              <Bar dataKey="risk" fill="url(#riskGradient)" radius={[4, 4, 0, 0]} />
              <defs>
                <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity={0.5} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Transactions List */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h3
            className="text-sm font-bold tracking-wider uppercase"
            style={{ color: "#fb923c" }}
          >
            Recent Transactions
          </h3>
          <span className="text-xs text-gray-600 font-semibold">
            {transactions.length} records
          </span>
        </div>

        <div
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.05)" }}
        >
          {/* Table header */}
          <div
            className="grid grid-cols-4 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-gray-600"
            style={{ background: "rgba(255,255,255,0.02)" }}
          >
            <span>Amount</span>
            <span>Risk Score</span>
            <span>Status</span>
            <span className="text-right">ID</span>
          </div>

          {transactions.map((t, i) => (
            <div
              key={t._id}
              className="grid grid-cols-4 px-4 py-3 items-center transition-all duration-200 hover:bg-white/[0.02]"
              style={{
                borderTop: i === 0 ? "none" : "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <span className="text-sm font-bold text-white">
                ₹{t.amount?.toLocaleString()}
              </span>
              <div className="flex items-center gap-2">
                <div
                  className="h-1.5 w-16 rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.07)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(t.riskScore, 100)}%`,
                      background:
                        t.riskScore > 70
                          ? "#f43f5e"
                          : t.riskScore > 40
                          ? "#f97316"
                          : "#22c55e",
                    }}
                  />
                </div>
                <span className="text-xs text-gray-400">
                  {t.riskScore?.toFixed ? t.riskScore.toFixed(1) : t.riskScore}
                </span>
              </div>
              <span>
                {t.isFraud ? (
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{
                      background: "rgba(244,63,94,0.12)",
                      color: "#f43f5e",
                      border: "1px solid rgba(244,63,94,0.25)",
                    }}
                  >
                    ⚠ Fraud
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{
                      background: "rgba(34,197,94,0.1)",
                      color: "#22c55e",
                      border: "1px solid rgba(34,197,94,0.2)",
                    }}
                  >
                    ✓ Safe
                  </span>
                )}
              </span>
              <span className="text-right text-xs text-gray-700 font-mono">
                {t._id?.slice(-6)?.toUpperCase()}
              </span>
            </div>
          ))}

          {transactions.length === 0 && (
            <div className="text-center py-12 text-gray-600 text-sm">
              No transactions yet. Simulate some data.
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

export default Dashboard;