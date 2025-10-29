import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import "./TimelineChart.css";

export default function TimelineChart({ data }) {
  const recent = data
    .slice()
    .sort((a, b) => a.properties.time - b.properties.time)
    .map((d) => ({
      time: new Date(d.properties.time).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      mag: d.properties?.mag || 0,
    }));

  return (
    <div className="timeline-chart">
      <h3 className="timeline-chart-title">
        Quakes Over Time
      </h3>
      <div className="timeline-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={recent}>
            <CartesianGrid strokeDasharray="3 3" vertical={true} />
            <XAxis 
              dataKey="time" 
              tick={{ fontSize: 9 }}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '8px'
              }}
            />
            <Area
              type="monotone"
              dataKey="mag"
              stroke="var(--chart-primary)"
              fill="var(--chart-fill)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
