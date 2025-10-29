// src/components/AverageDepthByRegion.jsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function AverageDepthByRegion({ data }) {
  const regionDepths = {};

  data.forEach(d => {
    const region = d.properties.place?.split(",").pop()?.trim() || "Unknown";
    if (!regionDepths[region]) regionDepths[region] = { total: 0, count: 0 };
    regionDepths[region].total += d.geometry.coordinates[2] || 0;
    regionDepths[region].count += 1;
  });

  const chartData = Object.entries(regionDepths)
    .map(([region, { total, count }]) => ({
      region,
      avgDepth: total / count,
    }))
    .sort((a, b) => b.avgDepth - a.avgDepth)
    .slice(0, 8);

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-3 text-gray-700">Average Depth by Region</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart layout="vertical" data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis dataKey="region" type="category" width={120} />
          <Tooltip />
          <Bar dataKey="avgDepth" fill="#6366f1" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-500 mt-2">Regions with deeper averages may indicate subduction zones.</p>
    </div>
  );
}
