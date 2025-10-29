import { CircleMarker, Popup } from "react-leaflet";
import { getMagnitudeColor, getMagnitudeRadius, formatTime } from "./utils";

export default function EarthquakeMarker({ feature }) {
  const { geometry, properties } = feature;
  const [lng, lat, depth] = geometry.coordinates;
  const color = getMagnitudeColor(properties.mag);
  const radius = getMagnitudeRadius(properties.mag);

  return (
    <CircleMarker
      center={[lat, lng]}
      pathOptions={{
        radius,
        fillColor: color,
        color: "#333",
        weight: 1,
        opacity: 0.9,
        fillOpacity: 0.7,
      }}
    >
      <Popup>
        <div className="p-1 font-sans text-sm">
          <h4 className="font-bold text-lg mb-1">{properties.place}</h4>
          <p>
            Magnitude:{" "}
            <span className="font-bold" style={{ color }}>
              M{properties.mag.toFixed(2)}
            </span>
          </p>
          <p>Depth: {depth.toFixed(2)} km</p>
          <p>Time: {formatTime(properties.time)}</p>
          <a
            href={properties.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline mt-2 inline-block"
          >
            View on USGS
          </a>
        </div>
      </Popup>
    </CircleMarker>
  );
}
