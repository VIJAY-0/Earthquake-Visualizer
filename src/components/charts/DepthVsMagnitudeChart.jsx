// src/components/DepthVsMagnitudeChart.jsx
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function DepthVsMagnitudeChart({ data }) {
  // Transform the data
  const scatterData = data.map((d) => ({
    mag: d.properties.mag,
    depth: d.geometry.coordinates[2],
    place: d.properties.place,
  }));

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-3 text-gray-700">
        Depth vs Magnitude
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            type="number"
            dataKey="mag"
            name="Magnitude"
            domain={[0, "auto"]}
            tickCount={8}
            label={{
              value: "Magnitude",
              position: "insideBottom",
              offset: -5,
              dy: 10,
            }}
          />
          <YAxis
            type="number"
            dataKey="depth"
            name="Depth (km)"
            reversed
            tickCount={8}
            label={{
              value: "Depth (km)",
              angle: -90,
              position: "insideLeft",
              dy: 40,
            }}
          />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            formatter={(value, name, { payload }) => {
              if (name === "Earthquakes") return payload.place;
              return value;
            }}
          />
          <Legend />
          <Scatter
            name="Earthquakes"
            data={scatterData}
            fill="#f97316"
            shape="circle"
            opacity={0.8}
          />
        </ScatterChart>
      </ResponsiveContainer>

      <p className="text-xs text-gray-500 mt-2">
        *Deeper earthquakes are plotted lower — shallow quakes near the surface
        appear higher.
      </p>
    </div>
  );
}
