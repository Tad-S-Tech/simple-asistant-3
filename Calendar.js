import React, { useState } from 'react';

function Calendar() {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState('');

  const addEvent = () => {
    if (newEvent.trim()) {
      setEvents([...events, newEvent]);
      setNewEvent('');
    }
  };

  return (
    <div>
      <h2>Kalendarz</h2>
      <input
        type="text"
        value={newEvent}
        onChange={(e) => setNewEvent(e.target.value)}
        placeholder="Dodaj wydarzenie"
      />
      <button onClick={addEvent}>Dodaj</button>
      <ul>
        {events.map((event, idx) => (
          <li key={idx}>{event}</li>
        ))}
      </ul>
    </div>
  );
}

export default Calendar;
