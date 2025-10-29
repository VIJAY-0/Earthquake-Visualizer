
import { useEffect, useState } from "react";
import { GeoJSON, useMap } from "react-leaflet";

import plateData from "../plate_boundaries.json"; // GeoJSON file


export default function PlateBoundariesLayer() {

    const [data, setData] = useState(plateData);
    const map = useMap();

    useEffect(() => {
    // Create a custom pane for tectonic boundaries
    map.createPane("plates");
    map.getPane("plates").style.zIndex = 6500000; // higher than default overlays
    map.getPane("plates").style.pointerEvents = "none"; // so clicks go through
    }, [map]);

    if (!data) return null;

    return (
    <GeoJSON
        data={data}
        pane="plates" // assign the custom pane
        style={{
        color: "#FF5733",
        weight: 2.5,
        opacity: 0.9,
        }}
    />
    );
}
