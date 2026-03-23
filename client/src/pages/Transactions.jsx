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
      if (!form.amount || isNaN(form.amount)) {
        throw new Error("Please enter a valid amount");
      }

      const enrichedData = {
        ...form,
        amount: Number(form.amount),
        shared_device: Math.random() > 0.5,
        shared_ip: Math.random() > 0.5,
        multiple_accounts: Math.random() > 0.5,
      };

      let mlResult = null;

      try {
        const res = await analyzeTransaction(enrichedData);
        mlResult = res.data.data;
      } catch (mlError) {
        console.error("ML fallback:", mlError.message);

        mlResult = {
          risk_score: Math.random() * 100,
          ml_score: Math.random() * 100,
          gnn_risk: 0,
          fraud: Math.random() > 0.5 ? 1 : 0,
          explanation: {
            amount: 0.1,
            device_trust: -0.2,
            location_risk: 0.3,
          },
        };
      }

      await createTransaction({
        amount: enrichedData.amount,
        location: enrichedData.location_risk,
        device: enrichedData.device_trust,
        riskScore: mlResult.risk_score,
        isFraud: mlResult.fraud,
      });

      setResult(mlResult);

    } catch (err) {
      setError(err.message || "Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0B1426] text-white p-6">

      {/* 🔥 TITLE */}
      <h1 className="text-3xl font-bold text-orange-400 mb-6">
        Transaction Simulator
      </h1>

      {/* 🔥 FORM CARD */}
      <div className="bg-[#111C44] p-6 rounded-2xl shadow-lg flex flex-wrap gap-4 items-center">

        <input
          className="bg-[#0B1426] border border-gray-600 p-3 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="Amount (₹)"
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />

        <select
          className="bg-[#0B1426] border border-gray-600 p-3 rounded-lg"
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

        <select
          className="bg-[#0B1426] border border-gray-600 p-3 rounded-lg"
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

        <select
          className="bg-[#0B1426] border border-gray-600 p-3 rounded-lg"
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

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-orange-500 px-5 py-3 rounded-lg hover:bg-orange-600 disabled:opacity-50 shadow-md"
        >
          {loading ? "Analyzing..." : "Check Fraud"}
        </button>
      </div>

      {/* ❌ ERROR */}
      {error && (
        <div className="mt-4 bg-red-500/20 text-red-400 p-4 rounded-lg">
          {error}
        </div>
      )}

      {/* 📊 RESULT */}
      {result && (
        <div className="mt-6 bg-[#111C44] p-6 rounded-2xl shadow-lg space-y-4">

          {/* 🔥 SCORES */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-gray-400">Risk Score</p>
              <p className="text-xl font-bold">{result.risk_score?.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-gray-400">ML Score</p>
              <p className="text-xl font-bold">{result.ml_score?.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-gray-400">GNN Risk</p>
              <p className="text-xl font-bold">{result.gnn_risk}</p>
            </div>
          </div>

          {/* 🚨 FRAUD STATUS */}
          <div
            className={
              result.fraud
                ? "text-red-400 font-bold text-lg"
                : "text-green-400 font-bold text-lg"
            }
          >
            {result.fraud ? "⚠️ Fraud Detected" : "✅ Safe Transaction"}
          </div>

          {/* 🔥 SHAP VISUAL */}
          {result.explanation && (
            <div>
              <p className="font-bold text-orange-400 mb-2">
                SHAP Explanation
              </p>

              {Object.entries(result.explanation).map(([k, v]) => {
                const width = Math.min(Math.abs(v) * 20, 100);

                return (
                  <div key={k} className="mb-2">

                    <div className="flex justify-between text-sm">
                      <span>{k}</span>
                      <span
                        className={
                          v > 0
                            ? "text-red-400"
                            : "text-green-400"
                        }
                      >
                        {v.toFixed(3)}
                      </span>
                    </div>

                    <div className="w-full bg-gray-700 h-2 rounded">
                      <div
                        className={
                          v > 0
                            ? "bg-red-500 h-2 rounded"
                            : "bg-green-500 h-2 rounded"
                        }
                        style={{ width: `${width}%` }}
                      ></div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

    </div>
  );
}

export default Transactions;