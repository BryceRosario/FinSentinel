import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ShapChart({ explanation }) {
  const data = Object.entries(explanation).map(([k, v]) => ({
    name: k,
    value: v,
  }));

  return (
    <div className="bg-gray-900 p-4 rounded-2xl mt-4">
      <h3 className="font-bold mb-2">📊 SHAP Analysis</h3>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}