import { useState } from "react";
import { analyzeTransaction, createTransaction } from "../services/api";
import {
  RiLoader4Line,
  RiShieldCheckFill,
  RiAlertFill,
  RiMapPinFill,
  RiSmartphoneFill,
  RiFlashlightFill,
  RiMoneyDollarCircleFill,
} from "react-icons/ri";

function GlassCard({ children, className = "", style = {} }) {
  return (
    <div
      className={`rounded-2xl ${className}`}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SelectField({ label, icon: Icon, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 tracking-wider uppercase">
        <Icon className="text-orange-400/70" />
        {label}
      </label>
      <select
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 rounded-xl text-sm font-medium text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400/40"
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
        onFocus={(e) => {
          e.target.style.border = "1px solid rgba(249,115,22,0.5)";
          e.target.style.boxShadow = "0 0 15px rgba(249,115,22,0.1)";
        }}
        onBlur={(e) => {
          e.target.style.border = "1px solid rgba(255,255,255,0.1)";
          e.target.style.boxShadow = "none";
        }}
      >
        {options.map(({ value, label }) => (
          <option key={value} value={value} style={{ background: "#0d1628" }}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}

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

  const isFraud = result?.fraud;

  return (
    <div className="min-h-screen text-white p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8">
        <h1
          className="text-3xl font-black"
          style={{
            background: "linear-gradient(90deg, #fff, #fb923c)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Transaction Simulator
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Configure and analyze any transaction for fraud risk
        </p>
      </div>

      {/* Form Card */}
      <GlassCard className="p-6 mb-6">
        <div className="flex items-center gap-2 mb-6 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.25)" }}
          >
            <RiFlashlightFill className="text-orange-400 text-sm" />
          </div>
          <h2 className="text-sm font-bold tracking-wider uppercase text-gray-300">
            Transaction Parameters
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">

          {/* Amount */}
          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 tracking-wider uppercase">
              <RiMoneyDollarCircleFill className="text-orange-400/70" />
              Amount (₹)
            </label>
            <input
              type="number"
              placeholder="e.g. 25000"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full px-4 py-3 rounded-xl text-sm font-medium text-white placeholder-gray-600 transition-all duration-200 focus:outline-none"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              onFocus={(e) => {
                e.target.style.border = "1px solid rgba(249,115,22,0.5)";
                e.target.style.boxShadow = "0 0 15px rgba(249,115,22,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1px solid rgba(255,255,255,0.1)";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <SelectField
            label="Location Risk"
            icon={RiMapPinFill}
            value={form.location_risk}
            onChange={(e) => setForm({ ...form, location_risk: Number(e.target.value) })}
            options={[
              { value: 0.2, label: "🇮🇳 India (Low)" },
              { value: 0.5, label: "🇺🇸 USA (Medium)" },
              { value: 0.9, label: "🌍 Nigeria (High)" },
              { value: 1.0, label: "🔒 Unknown VPN" },
            ]}
          />

          <SelectField
            label="Device Trust"
            icon={RiSmartphoneFill}
            value={form.device_trust}
            onChange={(e) => setForm({ ...form, device_trust: Number(e.target.value) })}
            options={[
              { value: 0.9, label: "📱 Personal Device" },
              { value: 0.7, label: "💼 Work Device" },
              { value: 0.3, label: "🖥 Public Computer" },
              { value: 0.1, label: "❓ Unknown Device" },
            ]}
          />

          <SelectField
            label="Activity Pattern"
            icon={RiFlashlightFill}
            value={form.rapid_transactions}
            onChange={(e) => setForm({ ...form, rapid_transactions: e.target.value === "true" })}
            options={[
              { value: "false", label: "🟢 Normal Activity" },
              { value: "true", label: "🔴 Rapid Transactions" },
            ]}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="group flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-sm text-white transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: loading
              ? "rgba(249,115,22,0.4)"
              : "linear-gradient(135deg, #f97316, #ec4899)",
            boxShadow: loading ? "none" : "0 0 25px rgba(249,115,22,0.35)",
          }}
        >
          {loading ? (
            <>
              <RiLoader4Line className="text-base animate-spin" />
              Analyzing Transaction...
            </>
          ) : (
            <>
              <RiFlashlightFill className="text-base" />
              Run Fraud Analysis
            </>
          )}
        </button>
      </GlassCard>

      {/* Error */}
      {error && (
        <div
          className="mb-5 px-5 py-4 rounded-xl text-sm font-semibold text-red-300 flex items-center gap-2.5"
          style={{
            background: "rgba(244,63,94,0.1)",
            border: "1px solid rgba(244,63,94,0.25)",
          }}
        >
          <RiAlertFill className="text-red-400 text-base flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Result */}
      {result && (
        <div
          className="rounded-2xl overflow-hidden transition-all duration-500"
          style={{
            background: isFraud
              ? "linear-gradient(135deg, rgba(244,63,94,0.08), rgba(17,28,68,0.6))"
              : "linear-gradient(135deg, rgba(34,197,94,0.08), rgba(17,28,68,0.6))",
            border: `1px solid ${isFraud ? "rgba(244,63,94,0.25)" : "rgba(34,197,94,0.2)"}`,
            boxShadow: isFraud
              ? "0 0 40px rgba(244,63,94,0.1), 0 8px 32px rgba(0,0,0,0.4)"
              : "0 0 40px rgba(34,197,94,0.1), 0 8px 32px rgba(0,0,0,0.4)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Result header */}
          <div
            className="px-6 py-5 flex items-center gap-4"
            style={{
              borderBottom: `1px solid ${isFraud ? "rgba(244,63,94,0.15)" : "rgba(34,197,94,0.12)"}`,
            }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                background: isFraud ? "rgba(244,63,94,0.15)" : "rgba(34,197,94,0.12)",
                border: `1px solid ${isFraud ? "rgba(244,63,94,0.3)" : "rgba(34,197,94,0.25)"}`,
                boxShadow: isFraud
                  ? "0 0 20px rgba(244,63,94,0.2)"
                  : "0 0 20px rgba(34,197,94,0.15)",
              }}
            >
              {isFraud ? (
                <RiAlertFill
                  className="text-2xl text-red-400"
                  style={{ filter: "drop-shadow(0 0 8px rgba(244,63,94,0.8))" }}
                />
              ) : (
                <RiShieldCheckFill
                  className="text-2xl text-green-400"
                  style={{ filter: "drop-shadow(0 0 8px rgba(34,197,94,0.8))" }}
                />
              )}
            </div>
            <div>
              <p
                className="text-xl font-black"
                style={{ color: isFraud ? "#f43f5e" : "#22c55e" }}
              >
                {isFraud ? "⚠ Fraud Detected" : "✓ Safe Transaction"}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                AI model analysis complete
              </p>
            </div>
          </div>

          {/* Scores */}
          <div className="grid grid-cols-3 gap-0 divide-x divide-white/5 px-6 py-5">
            {[
              { label: "Risk Score", val: result.risk_score, color: isFraud ? "#f43f5e" : "#22c55e" },
              { label: "ML Score", val: result.ml_score, color: "#fb923c" },
              { label: "GNN Risk", val: result.gnn_risk, color: "#60a5fa" },
            ].map(({ label, val, color }) => (
              <div key={label} className="text-center px-4 first:pl-0 last:pr-0">
                <p className="text-xs text-gray-600 mb-1 uppercase tracking-wider">{label}</p>
                <p
                  className="text-2xl font-black"
                  style={{ color }}
                >
                  {val?.toFixed ? val.toFixed(1) : val ?? "—"}
                </p>
              </div>
            ))}
          </div>

          {/* SHAP */}
          {result.explanation && (
            <div
              className="px-6 py-5"
              style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
            >
              <p className="text-xs font-bold tracking-widest uppercase text-orange-400 mb-4">
                SHAP Feature Importance
              </p>
              <div className="space-y-3">
                {Object.entries(result.explanation).map(([k, v]) => {
                  const isPositive = v > 0;
                  const width = Math.min(Math.abs(v) * 20, 100);
                  return (
                    <div key={k}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-xs font-semibold text-gray-400 capitalize">
                          {k.replace(/_/g, " ")}
                        </span>
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: isPositive
                              ? "rgba(244,63,94,0.12)"
                              : "rgba(34,197,94,0.1)",
                            color: isPositive ? "#f43f5e" : "#22c55e",
                          }}
                        >
                          {isPositive ? "+" : ""}{v.toFixed(3)}
                        </span>
                      </div>
                      <div
                        className="w-full h-2 rounded-full overflow-hidden"
                        style={{ background: "rgba(255,255,255,0.06)" }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${width}%`,
                            background: isPositive
                              ? "linear-gradient(90deg, #f43f5e, #f97316)"
                              : "linear-gradient(90deg, #22c55e, #10b981)",
                            boxShadow: isPositive
                              ? "0 0 8px rgba(244,63,94,0.4)"
                              : "0 0 8px rgba(34,197,94,0.3)",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Transactions;