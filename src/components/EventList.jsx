import React, { useState } from "react";
import EventCard from "./EventCard";
import EventDetailModal from "./EventDetailModal";
import "./EventList.css";

const EventList = ({ events }) => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="event-list">
      {events.map((event, index) => (
        <EventCard
          key={index}
          event={event}
          onSelect={() => setSelectedEvent(event)}
        />
      ))}

      {selectedEvent && (
        <EventDetailModal
          neo={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  );
};

export default EventList;


