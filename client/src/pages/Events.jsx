import React, { useEffect, useState } from 'react';
import EventCard from '../components/EventCard';
import { createEvent, getEvents } from '../services/api';

const initialForm = {
  title: '',
  description: '',
  dateTime: '',
  location: '',
  organizer: ''
};

const Events = () => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const fetchEvents = async () => {
    try {
      const { data } = await getEvents();
      setEvents(data);
    } catch (requestError) {
      setError('Events are temporarily unavailable. Please try again.');
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (Object.values(form).some((value) => !value.trim())) {
      setError('Please complete every field before sharing an event.');
      return;
    }

    try {
      await createEvent(form);
      setForm(initialForm);
      fetchEvents();
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Unable to share this event.');
    }
  };

  return (
    <div>
      <h1 className="page-title">Community Events</h1>
      <p className="page-intro">Make local gatherings easier to discover, from clean-ups to block meetings and family activities.</p>

      <div className="card">
        <h2 className="card-title">Share an upcoming event</h2>
        <p className="card-description">Give neighbors the details they need to participate.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input className="input-field" name="title" placeholder="Event title" value={form.title} onChange={handleChange} />
            <input className="input-field" name="organizer" placeholder="Organizer or contact name" value={form.organizer} onChange={handleChange} />
            <input className="input-field" name="dateTime" type="datetime-local" value={form.dateTime} onChange={handleChange} />
            <input className="input-field" name="location" placeholder="Location" value={form.location} onChange={handleChange} />
          </div>
          <textarea className="input-field" name="description" placeholder="What should neighbors know?" value={form.description} onChange={handleChange} rows="3" />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="btn-primary">Share event</button>
        </form>
      </div>

      <div className="section-heading">
        <div>
          <h2 className="section-title">Upcoming in the neighborhood</h2>
          <p className="card-description">{events.length ? `${events.length} event${events.length === 1 ? '' : 's'} shared by residents.` : 'No events have been shared yet.'}</p>
        </div>
      </div>
      <div className="grid">
        {events.map((event) => <EventCard key={event.id} event={event} />)}
      </div>
    </div>
  );
};

export default Events;
