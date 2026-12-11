const toRadians = (deg) => (deg * Math.PI) / 180;

const haversineMeters = (a, b) => {
  const R = 6371000;
  const dLat = toRadians(b.latitude - a.latitude);
  const dLon = toRadians(b.longitude - a.longitude);
  const lat1 = toRadians(a.latitude);
  const lat2 = toRadians(b.latitude);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLon = Math.sin(dLon / 2);
  const h =
    sinDLat * sinDLat +
    Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;

  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
};

const formatDistance = (meters) => {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(2)} km`;
  }
  return `${Math.round(meters)} m`;
};

const formatDuration = (ms) => {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  if (totalSeconds < 60) return `${totalSeconds} sec`;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return seconds > 0 ? `${minutes} min ${seconds} sec` : `${minutes} min`;
};

/**
 * Computes human-readable distance, duration, and point count from a track document.
 */
export const getTrackStats = (track) => {
  const locations = Array.isArray(track?.locations) ? track.locations : [];
  const pointsCount = locations.length;

  let distance = track?.distance || "—";
  let duration = track?.duration || "—";

  if (!track?.distance && pointsCount >= 2) {
    let totalMeters = 0;
    for (let i = 1; i < pointsCount; i += 1) {
      const prev = locations[i - 1]?.coords;
      const curr = locations[i]?.coords;
      if (prev && curr) {
        totalMeters += haversineMeters(prev, curr);
      }
    }
    distance = formatDistance(totalMeters);
  } else if (!track?.distance && pointsCount === 1) {
    distance = "0 m";
  }

  if (!track?.duration && pointsCount >= 2) {
    const firstTs = locations[0]?.timestamp;
    const lastTs = locations[pointsCount - 1]?.timestamp;
    if (typeof firstTs === "number" && typeof lastTs === "number") {
      duration = formatDuration(lastTs - firstTs);
    }
  } else if (!track?.duration && pointsCount === 1) {
    duration = "0 sec";
  }

  return {
    pointsCount,
    pointsLabel: `${pointsCount} ${pointsCount === 1 ? "point" : "points"}`,
    distance,
    duration,
  };
};
