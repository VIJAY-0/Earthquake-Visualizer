import React, { useState, useEffect, useRef } from "react";
import Header from "./components/Header";
import MapContainer from "./components/MapContainer";
import LoadingOverlay from "./components/LoadingOverlay";
import Sidebar from "./components/Sidebar";
import TimelineChart from "./components/charts/TimelineChart";
import AverageDepthByRegion from "./components/charts/AverageDepthByRegion";
import DepthVsMagnitudeChart from "./components/charts/DepthVsMagnitudeChart";

import PlateBoundariesLayer from "./components/PlateBoundariesLayer";

import "./App.css";


export default function App() {
  const [infoText, setInfoText] = useState("Loading earthquake data...");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [data, setData] = useState([]);
  const [selectedRange, setSelectedRange] = useState("week");

  // When user changes time range, show loading while MapContainer refetches
  useEffect(() => {
    setLoading(true);
  }, [selectedRange]);

  // expose a small map API ref so sidebar clicks can focus markers
  const mapApiRef = useRef(null);
  const setMapApi = (api) => {
    mapApiRef.current = api;
  };

const stats = (() => {
  const total = data.length;
  const maxMag = data.reduce(
    (m, d) => Math.max(m, d.properties?.mag || 0),
    0
  );
  const avgDepth =
    data.reduce((sum, d) => sum + (d.geometry?.coordinates?.[2] || 0), 0) /
    (total || 1);

  const avgMag =
    data.reduce((sum, d) => sum + (d.properties?.mag || 0), 0) /
    (total || 1);

  const recentEvent = data.reduce(
    (latest, d) =>
      !latest || d.properties.time > latest.properties.time ? d : latest,
    null
  );

  return {
    total,
    maxMag,
    avgDepth,
    avgMag,
    recent: recentEvent?.properties?.place || "Unknown",
    recentTime: recentEvent?.properties?.time || null,
  };
})();


  return (
    <div className="flex flex-col h-screen">
      <Header info={infoText} selectedRange={selectedRange} onRangeChange={setSelectedRange} />
      
  <div className="flex flex-1" style={{ marginTop: '6rem' }}>
  <Sidebar data={data} stats={stats} onFocusQuake={(id) => { if (mapApiRef.current && typeof mapApiRef.current.focus === 'function') mapApiRef.current.focus(id); }} />
  <div className="flex flex-col flex-1 overflow-hidden ml-80">
          <TimelineChart data={data} />
          <div className="flex-1">
            <MapContainer
              range={selectedRange}
              setInfoText={setInfoText}
              setLoading={setLoading}
              setError={setError}
              setData={setData}
              setMapApi={setMapApi}
            >
              <PlateBoundariesLayer />
            </MapContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 p-4">
            <AverageDepthByRegion data={data} />
            <DepthVsMagnitudeChart data={data} />
          </div>
        </div>
      </div>

      {loading && !error && <LoadingOverlay />}
      {error && (
        <div className="error-overlay">
          <div className="overlay-content">
            <h2 className="text-2xl font-bold mb-4">Data Error</h2>
            <p>Failed to load earthquake data. Please check the API source.</p>
          </div>
        </div>
      )}
    </div>
  );
}
