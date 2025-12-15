export function EventsIndex({ events, onShow }) {
  return (
    <div>
      <h1>All events ({events.length} total)</h1>
      {events.map((event) => (
        <div key={event.id}>
          <h2>{event.name}</h2>
          <h3>{event.location}</h3>
          <h3>{event.date}</h3>
          <button onClick={() => onShow(event)}>More info</button>
        </div>
      ))}
    </div>
  );
}
