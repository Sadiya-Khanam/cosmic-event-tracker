import React from "react";
import "./EventDetailModal.css";

const EventDetailModal = ({ neo, onClose }) => {
  if (!neo) return null;

  const hazardousText = neo.is_potentially_hazardous_asteroid ? "Hazardous" : "Safe";
  const hazardousIcon = neo.is_potentially_hazardous_asteroid ? "🔴" : "🟢";

  const approach = neo.close_approach_data[0];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>×</button>

        <h2>{neo.name}</h2>

        <p className={neo.is_potentially_hazardous_asteroid ? "hazard-yes" : "hazard-no"}>
          {hazardousIcon} {hazardousText}
        </p>

        <p>Estimated Diameter: {neo.estimated_diameter.kilometers.estimated_diameter_min.toFixed(2)} km</p>
        <p>Closest Approach: {approach?.close_approach_date_full || approach?.close_approach_date}</p>

        <p>
          NASA JPL URL:{" "}
          <a href={neo.nasa_jpl_url} target="_blank" rel="noopener noreferrer">View</a>
        </p>

        {approach && (
          <>
            <p>Relative Velocity: {parseFloat(approach.relative_velocity.kilometers_per_hour).toFixed(0)} km/h</p>
            <p>Miss Distance: {parseFloat(approach.miss_distance.kilometers).toFixed(0)} km</p>
            <p>Orbiting Body: {approach.orbiting_body}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default EventDetailModal;
