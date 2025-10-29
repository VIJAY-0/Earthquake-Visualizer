import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function DepthChart({ data }) {
  const depths = data
    .slice(0, 50)
    .map((d, i) => ({
      index: i + 1,
      depth: d.geometry?.coordinates?.[2] || 0,
    }));

  return (
    <div className="bg-gray-50 p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Depth Variation
      </h3>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={depths}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="index" tick={false} />
          <YAxis hide />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="depth"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
