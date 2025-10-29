import React, { useEffect } from "react";
import L from "leaflet";
import {
  getMagnitudeColor,
  getMagnitudeRadius,
  formatTime,
} from "./utils";

const INITIAL_CENTER = [20, 0];
const INITIAL_ZOOM = 2;

export default function MapContainer({ range = "week", setInfoText, setLoading, setError, setData, setMapApi }) {
  useEffect(() => {
    // Build USGS URL based on selected range: day | week | month
    const validRange = ["day", "week", "month"].includes(range) ? range : "week";
    const USGS_API_URL = `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_${validRange}.geojson`;

    const map = L.map("map", {
      scrollWheelZoom: false,
      zoomControl: true,
      doubleClickZoom: true,
      dragging: true,
    }).setView(INITIAL_CENTER, INITIAL_ZOOM);

    // Add zoom control to the top-right corner
    L.control.zoom({ position: "topright" }).addTo(map);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    // Layer group to hold markers so we can clear them easily
    const markersLayer = L.layerGroup().addTo(map);
    let markerIndex = {};

    // expose small API (focus) so parent can request focusing a feature by id
    if (setMapApi) {
      setMapApi({
        focus: (id, zoom = 6) => {
          // If a user clicks before markers have been indexed, retry a few times.
          let attempts = 0;
          const tryFocus = () => {
            const m = markerIndex[id];
            if (m) {
              const latlng = m.getLatLng();
              map.setView(latlng, zoom, { animate: true });
              m.openPopup();
            } else if (attempts < 10) {
              attempts++;
              setTimeout(tryFocus, 200);
            }
            // give up after ~2s
          };
          tryFocus();
        },
        focusLatLng: (lat, lng, zoom = 6) => {
          map.setView([lat, lng], zoom, { animate: true });
        },
      });
    }

    async function fetchAndPlotEarthquakes() {
      setLoading(true);
      try {
        const res = await fetch(USGS_API_URL);
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const data = await res.json();
        const valid = data.features.filter(
          (f) => f.properties && f.properties.mag !== null && f.properties.mag !== undefined
        );

        setData(valid || []);

        // clear previous markers
        markersLayer.clearLayers();

        valid.forEach((f) => {
          const { geometry, properties } = f;
          const lat = geometry.coordinates[1];
          const lng = geometry.coordinates[0];
          const depth = geometry.coordinates[2];
          const mag = properties.mag;

          const color = getMagnitudeColor(mag);
          const radius = getMagnitudeRadius(mag);

          const circle = L.circleMarker([lat, lng], {
            radius,
            fillColor: color,
            color: "#333",
            weight: 1,
            opacity: 0.9,
            fillOpacity: 0.7,
          });

          const popup = `
            <div class="p-1 font-sans text-sm">
              <h4 class="font-bold text-lg mb-1">${properties.place}</h4>
              <p>Magnitude:
                <span class="font-bold" style="color:${color};">
                  M${mag.toFixed(2)}
                </span>
              </p>
              <p>Depth: ${depth.toFixed(2)} km</p>
              <p>Time: ${formatTime(properties.time)}</p>
              <a href="${properties.url}" target="_blank"
                 rel="noopener noreferrer"
                 class="text-blue-500 hover:underline mt-2 inline-block">
                 View on USGS
              </a>
            </div>
          `;

          circle.bindPopup(popup);
          markersLayer.addLayer(circle);
          if (f.id) markerIndex[f.id] = circle;
        });

        setInfoText(
          `Showing ${valid.length} events from USGS. Circle size and color represent magnitude.`
        );
        setError(false);
      } catch (e) {
        console.error(e);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchAndPlotEarthquakes();

    return () => {
      if (setMapApi) setMapApi(null);
      map.remove();
    };
  }, [range, setInfoText, setLoading, setError, setData]);

  return (
    <div
      id="map"
      className="flex-grow"
      style={{
        height: "calc(100vh - 80px)",
        position: "relative",
        zIndex: "var(--z-map)",
      }}
    />
  );
}
