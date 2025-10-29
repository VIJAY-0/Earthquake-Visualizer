import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function Magnitudehart({ data }) {
  // Group magnitudes into bins
  const bins = [0, 2, 4, 6, 8];
  const magDist = bins.map((b, i) => {
    const count = data.filter(
      (d) =>
        d.properties?.mag >= b &&
        d.properties?.mag < (bins[i + 1] || Infinity)
    ).length;
    return { range: `${b}-${bins[i + 1] || "8+"}`, count };
  });

  return (
    <div className="bg-gray-50 p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Magnitude Distribution
      </h3>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={magDist}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="range" />
          <YAxis hide />
          <Tooltip />
          <Bar dataKey="count" fill="#f87171" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
