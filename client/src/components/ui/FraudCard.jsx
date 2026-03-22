export default function FraudCard({ data }) {
  const isFraud = data.fraud === 1;

  return (
    <div
      className={`p-5 rounded-2xl shadow-lg ${
        isFraud ? "bg-red-900" : "bg-green-900"
      }`}
    >
      <h2 className="text-xl font-bold">
        {isFraud ? "🚨 Fraud Detected" : "✅ Safe Transaction"}
      </h2>

      <div className="mt-3 space-y-1">
        <p>Risk Score: {data.risk_score.toFixed(2)}</p>
        <p>ML Score: {data.ml_score.toFixed(2)}</p>
        <p>GNN Risk: {data.gnn_risk}</p>
      </div>
    </div>
  );
}