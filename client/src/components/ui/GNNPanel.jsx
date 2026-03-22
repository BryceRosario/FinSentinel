export default function GNNPanel({ reasons }) {
  return (
    <div className="bg-gray-900 p-4 rounded-2xl mt-4">
      <h3 className="font-bold">🔗 Network Risk Signals</h3>

      <ul className="mt-2 space-y-1">
        {reasons.length === 0 ? (
          <li>No suspicious activity</li>
        ) : (
          reasons.map((r, i) => (
            <li key={i} className="text-red-400">
              • {r}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}