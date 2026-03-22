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
} from "recharts";

// 🔥 New UI Components
import FraudCard from "../components/ui/FraudCard";
import ShapChart from "../components/ui/ShapChart";
import GNNPanel from "../components/ui/GNNPanel";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getTransactions();
    setTransactions(res.data.data);
  };

  // 🔥 Simulate AI Transaction
  const handleSimulate = async () => {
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
  };

  // 📊 Stats
  const fraudCount = transactions.filter((t) => t.isFraud).length;
  const safeCount = transactions.length - fraudCount;

  const pieData = [
    { name: "Fraud", value: fraudCount },
    { name: "Safe", value: safeCount },
  ];

  const riskData = transactions.map((t, index) => ({
    name: `T${index + 1}`,
    risk: t.riskScore,
  }));

  return (
    <div className="min-h-screen bg-[#0B1426] text-white p-6">

      {/* 🔥 Title */}
      <h1 className="text-3xl font-bold text-orange-400 mb-6">
        FinSentinel AI Dashboard
      </h1>

      {/* 🚨 SIMULATION BUTTON */}
      <button
        onClick={handleSimulate}
        className="bg-red-500 px-4 py-2 rounded mb-6 hover:bg-red-600"
      >
        🚨 Simulate AI Fraud Detection
      </button>

      {/* 🔥 AI RESULT SECTION */}
      {result && (
        <div className="mb-8 space-y-4">
          <FraudCard data={result} />
          <ShapChart explanation={result.explanation} />
          <GNNPanel reasons={result.gnn_reasons} />
        </div>
      )}

      {/* 📊 KPI Cards */}
      <div className="grid grid-cols-3 gap-6 mb-6">

        <div className="bg-[#111C44] p-4 rounded-xl shadow">
          <h2 className="text-gray-400">Fraud Cases</h2>
          <p className="text-2xl font-bold text-red-400">
            {fraudCount}
          </p>
        </div>

        <div className="bg-[#111C44] p-4 rounded-xl shadow">
          <h2 className="text-gray-400">Safe Transactions</h2>
          <p className="text-2xl font-bold text-green-400">
            {safeCount}
          </p>
        </div>

        <div className="bg-[#111C44] p-4 rounded-xl shadow">
          <h2 className="text-gray-400">Total</h2>
          <p className="text-2xl font-bold text-orange-400">
            {transactions.length}
          </p>
        </div>

      </div>

      {/* 📊 Charts */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        {/* Pie Chart */}
        <div className="bg-[#111C44] p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-orange-400 mb-4">
            Fraud vs Safe
          </h3>

          <PieChart width={300} height={300}>
            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={100}
              label
            >
              <Cell fill="#ef4444" />
              <Cell fill="#22c55e" />
            </Pie>
          </PieChart>
        </div>

        {/* Bar Chart */}
        <div className="bg-[#111C44] p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-orange-400 mb-4">
            Risk Scores
          </h3>

          <BarChart width={400} height={300} data={riskData}>
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Bar dataKey="risk" fill="#f97316" />
          </BarChart>
        </div>

      </div>

      {/* 📜 Transactions */}
      <div>
        <h3 className="text-xl font-semibold text-orange-400 mb-4">
          Recent Transactions
        </h3>

        {transactions.map((t) => (
          <div
            key={t._id}
            className="bg-[#111C44] p-3 rounded-lg shadow mb-2 flex justify-between"
          >
            <span>₹{t.amount}</span>

            <span className="text-gray-300">
              {t.riskScore}
            </span>

            <span
              className={
                t.isFraud
                  ? "text-red-400 font-bold"
                  : "text-green-400 font-bold"
              }
            >
              {t.isFraud ? "Fraud ⚠️" : "Safe ✅"}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Dashboard;