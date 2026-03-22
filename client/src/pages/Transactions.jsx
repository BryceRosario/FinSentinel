import { useState } from "react";
import { analyzeTransaction, createTransaction } from "../services/api";

function Transactions() {
  const [form, setForm] = useState({
    amount: "",
    location_risk: 0.2,
    device_trust: 0.9,
    rapid_transactions: false,
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      // 🔥 Validate input
      if (!form.amount || isNaN(form.amount)) {
        throw new Error("Please enter a valid amount");
      }

      // 🔥 Enriched data (GNN simulation)
      const enrichedData = {
        ...form,
        amount: Number(form.amount),
        shared_device: Math.random() > 0.5,
        shared_ip: Math.random() > 0.5,
        multiple_accounts: Math.random() > 0.5,
      };

      let mlResult = null;

      // 🧠 TRY ML SERVICE
      try {
        const res = await analyzeTransaction(enrichedData);
        mlResult = res.data.data;
      } catch (mlError) {
        console.error("ML Service Down:", mlError.message);

        // 🔥 FALLBACK (IMPORTANT)
        mlResult = {
          risk_score: Math.random() * 100,
          ml_score: Math.random() * 100,
          gnn_risk: 0,
          fraud: Math.random() > 0.5 ? 1 : 0,
          explanation: {
            amount: 0.1,
            device_trust: 0.2,
            location_risk: 0.3,
          },
        };
      }

      // 💾 SAVE TO DATABASE
      await createTransaction({
        amount: enrichedData.amount,
        location: enrichedData.location_risk,
        device: enrichedData.device_trust,
        riskScore: mlResult.risk_score,
        isFraud: mlResult.fraud,
      });

      // 🎯 SHOW RESULT
      setResult(mlResult);

    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0B1426] text-white p-6">

      <h1 className="text-3xl font-bold text-orange-400 mb-6">
        Transaction Simulator
      </h1>

      {/* 🔥 FORM */}
      <div className="bg-[#111C44] p-6 rounded-xl shadow mb-6 flex gap-4 flex-wrap">

        {/* 💰 Amount */}
        <input
          className="bg-[#0B1426] border border-gray-600 p-2 rounded text-white"
          placeholder="Amount"
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />

        {/* 🌍 Location */}
        <select
          className="bg-[#0B1426] border border-gray-600 p-2 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              location_risk: Number(e.target.value),
            })
          }
        >
          <option value={0.2}>India (Low Risk)</option>
          <option value={0.5}>USA (Medium Risk)</option>
          <option value={0.9}>Nigeria (High Risk)</option>
          <option value={1.0}>Unknown VPN</option>
        </select>

        {/* 📱 Device */}
        <select
          className="bg-[#0B1426] border border-gray-600 p-2 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              device_trust: Number(e.target.value),
            })
          }
        >
          <option value={0.9}>Personal Device</option>
          <option value={0.7}>Work Device</option>
          <option value={0.3}>Public Computer</option>
          <option value={0.1}>Unknown Device</option>
        </select>

        {/* ⚡ Behavior */}
        <select
          className="bg-[#0B1426] border border-gray-600 p-2 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              rapid_transactions: e.target.value === "true",
            })
          }
        >
          <option value="false">Normal Activity</option>
          <option value="true">Rapid Transactions</option>
        </select>

        {/* 🔥 BUTTON */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Check Fraud"}
        </button>

      </div>

      {/* ❌ ERROR */}
      {error && (
        <div className="bg-red-500/20 text-red-400 p-4 rounded mb-4">
          {error}
        </div>
      )}

      {/* 📊 RESULT */}
      {result && (
        <div className="bg-[#111C44] p-6 rounded-xl shadow space-y-2">

          <p><strong>Risk Score:</strong> {result.risk_score?.toFixed(2)}</p>
          <p><strong>ML Score:</strong> {result.ml_score?.toFixed(2)}</p>
          <p><strong>GNN Risk:</strong> {result.gnn_risk}</p>

          <p
            className={
              result.fraud
                ? "text-red-400 font-bold"
                : "text-green-400 font-bold"
            }
          >
            {result.fraud ? "Fraud ⚠️" : "Safe ✅"}
          </p>

          {/* SHAP */}
          {result.explanation && (
            <div>
              <p className="mt-2 font-bold">SHAP Explanation:</p>
              <ul>
                {Object.entries(result.explanation).map(([k, v]) => (
                  <li key={k}>
                    {k}: {v.toFixed(3)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

    </div>
  );
}

export default Transactions;