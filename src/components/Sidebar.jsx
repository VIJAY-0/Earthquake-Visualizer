import { formatTime } from "./utils";
import MagnitudeChart from "./charts/MagnitudeChart";
import DepthChart from "./charts/DepthChart";
import "./Sidebar.css";

export default function Sidebar({ data, stats, onFocusQuake }) {
  // Prepare recent quakes list: show between 1 and 5 items; prefer 5 when available and at least 3 when possible
  const recentCount = data.length >= 3 ? Math.min(5, data.length) : data.length;
  const recentList = data
    .slice()
    .sort((a, b) => b.properties.time - a.properties.time)
    .slice(0, recentCount);
  return (
    <aside className="sidebar">
      {/* Header */}
      <div className="sidebar-header">
        <h2 className="sidebar-title">Global Earthquake Summary</h2>
        <p className="sidebar-subtitle">Overview of recent seismic activity</p>
      </div>


      {/* Stats Section */}
      <section className="sidebar-section">
        <h3 className="section-title">Quick Stats</h3>
        <ul className="stats-list">
          <li className="stats-item">
            <span className="stats-label">Total Earthquakes:</span>
            <span className="stats-value">{stats.total}</span>
          </li>
          <li className="stats-item">
            <span className="stats-label">Max Magnitude:</span>
            <span className="stats-value danger">{stats.maxMag.toFixed(1)}</span>
          </li>
          <li className="stats-item">
            <span className="stats-label">Avg Depth:</span>
            <span className="stats-value info">{stats.avgDepth.toFixed(1)} km</span>
          </li>
        </ul>
      </section>

      {/* Recent Earthquakes (list) */}
      <section className="sidebar-section recent-quake">
        <h3 className="section-title">Recent Quakes</h3>
        {recentList && recentList.length > 0 ? (
          <ul className="recent-list">
            {recentList.map((r) => (
              <li
                key={r.id}
                className="recent-item"
                role="button"
                tabIndex={0}
                onClick={() => onFocusQuake && onFocusQuake(r.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") onFocusQuake && onFocusQuake(r.id);
                }}
              >
                <div className="recent-left">
                  <div className="recent-place">{r.properties.place}</div>
                  <div className="recent-meta">{formatTime(r.properties.time)}</div>
                </div>
                <div className="recent-right">
                  <span className="recent-mag">M{(r.properties.mag || 0).toFixed(1)}</span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="recent-time">No recent quakes available</p>
        )}
      </section>

      {/* Charts Section */}
      <div className="charts-container">
        <h3 className="charts-title">Data Insights</h3>
        <MagnitudeChart data={data} />
        <DepthChart data={data} />
      </div>
      
      {/* Footer */}
      <div className="sidebar-footer">
        Data sourced from USGS API
      </div>
    </aside>
  );
}
