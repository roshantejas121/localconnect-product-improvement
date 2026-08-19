import React from 'react';

const EventCard = ({ event }) => {
  const eventDate = new Date(event.dateTime);

  return (
    <article className="card event-card">
      <div className="card-header">
        <span className="badge status-blue">Community event</span>
        <span className="timestamp">{eventDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
      </div>
      <h2 className="card-title">{event.title}</h2>
      <p className="card-description">{event.description}</p>
      <div className="detail-list">
        <span><strong>When:</strong> {eventDate.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span>
        <span><strong>Where:</strong> {event.location}</span>
        <span><strong>Organizer:</strong> {event.organizer}</span>
      </div>
    </article>
  );
};

export default EventCard;
