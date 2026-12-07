import { useState } from "react";

export function RsvpForm({ onAddRsvp }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attending: "",
    guests: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
  e.preventDefault();

  const newErrors = {};
  if (!formData.name.trim()) {
    newErrors.name = 'Name is required';
  }
 if (!formData.email.trim()) {
  newErrors.email = 'Email is required';
} else if (!formData.email.includes('@') || !formData.email.includes('.')) {
  newErrors.email = 'Please enter a valid email address';
}

// Attending required
if (!formData.attending) {
  newErrors.attending = 'Please choose yes or no';
}

// Guests: only required if attending yes
if (formData.attending === 'yes') {
  const guestsNumber = Number(formData.guests);
  if (!formData.guests) {
    newErrors.guests = 'Number of guests is required';
  } else if (Number.isNaN(guestsNumber) || guestsNumber < 1) {
    newErrors.guests = 'Guests must be at least 1';
  }
}

setErrors(newErrors);

  const hasErrors = Object.keys(newErrors).length > 0;
  if (hasErrors) {
    return;
  }

  const newRsvp = {
      id: crypto.randomUUID(), // for stable keys later
      name: formData.name,
      email: formData.email,
      attending: formData.attending,
      guests: formData.guests,
    };

    onAddRsvp(newRsvp);

    // clear form and errors on successful submit
    setFormData({
      name: "",
      email: "",
      attending: "",
      guests: "",
    });
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Event RSVP</h2>

      <div>
        <label>
          Name
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        {errors.name && <p style={{color: 'red'}}>{errors.name}</p>}
      </div>

      <div>
        <label>
          Email
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}
      </div>

      <div>
        <fieldset>
            {errors.attending && <p style={{ color: 'red' }}>{errors.attending}</p>}
          <legend>Will you be attending?</legend>
          <label>
            <input
              type="radio"
              name="attending"
              value="yes"
              checked={formData.attending === "yes"}
              onChange={handleChange}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="attending"
              value="no"
              checked={formData.attending === "no"}
              onChange={handleChange}
            />
            No
          </label>
        </fieldset>
      </div>

      <div>
        <label>
          Number of guests
          <input
            name="guests"
            type="number"
            
            value={formData.guests}
            onChange={handleChange}
          />
        </label>
        {errors.guests && <p style={{ color: 'red' }}>{errors.guests}</p>}
      </div>

      <button type="submit">Submit RSVP</button>
    </form>
  );
}