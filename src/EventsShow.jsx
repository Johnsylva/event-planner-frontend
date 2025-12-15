export function EventsShow({ event }) {
  return (
    <div>
      <h1>Event information</h1>
      <p>Name: {event.name}</p>
      <p>Location: {event.location}</p>
      <p>Date: {event.date}</p>
      <div className="mb-3">
        <strong>Attendees: </strong>
        {event.attendees && event.attendees.length > 0 ? (
          <ul>
            {event.attendees.map((attendee) => (
              <li key={attendee.id}>{attendee.name}</li>
            ))}
          </ul>
        ) : (
          <span className="text-muted">No attendees</span>
        )}
      </div>
    </div>
  );
}
