import React from "react";
import "./EventCard.css";

const EventCard = ({ event, onSelect }) => {
  if (!event || typeof event !== "object") return null;
  let avgDiameter = "N/A";
  if (
    event.estimated_diameter &&
    event.estimated_diameter.kilometers &&
    typeof event.estimated_diameter.kilometers.estimated_diameter_min === "number" &&
    typeof event.estimated_diameter.kilometers.estimated_diameter_max === "number"
  ) {
    const { estimated_diameter_min: min, estimated_diameter_max: max } =
      event.estimated_diameter.kilometers;
    avgDiameter = ((min + max) / 2).toFixed(2);
  }

  let approachDateTime = "N/A";
  if (Array.isArray(event.close_approach_data) && event.close_approach_data.length > 0) {
    const approach = event.close_approach_data[0];
    approachDateTime = approach?.close_approach_date_full || approach?.close_approach_date || "N/A";
  }

  return (
    <div className="event-card" onClick={() => onSelect(event)}>
      <h3>{event.name || "Unknown NEO"}</h3>

      {event.is_potentially_hazardous_asteroid ? (
        <p className="hazard-yes">⚠️ Hazardous</p>
      ) : (
        <p className="hazard-no">🟢 Safe</p>
      )}

      <p>
        <strong>Estimated Diameter:</strong> {avgDiameter} km
      </p>
      <p>
        <strong>Closest Approach:</strong> {approachDateTime}
      </p>
    </div>
  );
};

export default EventCard;

