export function RsvpList({ rsvps }) {
  if (rsvps.length === 0) {
    return <p>No RSVPs yet. Be the first to respond!</p>;
  }

  return (
    <section>
      <h2>RSVPs</h2>
      <ul>
        {rsvps.map(rsvp => (
          <li key={rsvp.id}>
            <strong>{rsvp.name}</strong> ({rsvp.email}) —{" "}
            {rsvp.attending === "yes" ? "Attending" : "Not attending"}
            {rsvp.attending === "yes" && rsvp.guests && (
              <> • Guests: {rsvp.guests}</>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}