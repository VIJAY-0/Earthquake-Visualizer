export const getMagnitudeColor = (mag) => {
  if (mag >= 6.0) return "#cc0000";
  if (mag >= 5.0) return "#ff6600";
  if (mag >= 4.0) return "#ffcc00";
  if (mag >= 3.0) return "#ffff66";
  return "#99ff99";
};

export const getMagnitudeRadius = (mag) => Math.max(3, mag * 4.5);

export const formatTime = (time) =>
  new Date(time).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  
