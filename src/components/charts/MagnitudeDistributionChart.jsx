// src/components/MagnitudeDistributionChart.jsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

export default function MagnitudeDistributionChart({ data }) {
  // Example data: [{ range: "0-2", count: 10 }, { range: "2-4", count: 30 }, ...]
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-3 text-gray-700">Magnitude Distribution</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="range" />
          <YAxis dataKey="count"/>
          <Tooltip />
          <Legend />
          <Bar dataKey="count" name="Earthquakes" fill="#3b82f6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
