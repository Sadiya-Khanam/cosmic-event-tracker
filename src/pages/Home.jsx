import React, { useState, useEffect } from "react";
import { fetchNEOData } from "../api/nasaApi";
import EventList from "../components/EventList";
import LoadingSpinner from "../components/LoadingSpinner";
import EventDetailModal from "../components/EventDetailModal";
import "./Home.css";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError("");
      try {
        const today = new Date().toISOString().split("T")[0];
        const end = new Date();
        end.setDate(end.getDate() + 2);
        const endDate = end.toISOString().split("T")[0];

        const rawData = await fetchNEOData(today, endDate);

        if (!rawData.near_earth_objects) {
          setEvents([]);
          setError("No NEO data available.");
          return;
        }

        const flatList = Object.keys(rawData.near_earth_objects).reduce(
          (acc, date) => acc.concat(rawData.near_earth_objects[date]),
          []
        );

        setEvents(flatList);
      } catch (err) {
        setError("Failed to load data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="home-container">
      <h2 className="home-title">Upcoming Near-Earth Objects</h2>

      {loading && <LoadingSpinner />}

      {!loading && error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <EventList events={events} onSelect={setSelectedEvent} />
      )}

      {selectedEvent && (
        <EventDetailModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
};

export default Home;
