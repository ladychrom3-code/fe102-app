import { useState } from 'react';
export function FeedbackForm({ onAddSubmission, submissions }) {
  const [form, setForm] = useState({ name: '', text: '', rating: '' });

  const [errors, setErrors] = useState({ name: '', text: '', rating: '' });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(prevForm => ({
      ...prevForm,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {
      name: '',
      text: '',
      rating: '',
    };

    if (!form.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!form.text.trim()) {
      newErrors.text = 'Feedback is required';
    }

    if (!form.rating) {
      newErrors.rating = 'Rating is required';
    }

    setErrors(newErrors);

    // If there is any error, stop here for now
    const hasErrors = newErrors.name || newErrors.text || newErrors.rating;
    if (hasErrors) {
      return;
    }

    onAddSubmission(form);

    setForm({
      name: '',
      text: '',
      rating: '',
    });

    setErrors({
      name: '',
      text: '',
      rating: '',
    });
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Your name</label>
        <input id="name-input" name="name" value={form.name} onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}
        <label>Your feedback</label>
        <input id="feedback-text" name="text" value={form.text} onChange={handleChange} />
        {errors.text && <p className="error">{errors.text}</p>}
        <label>Rating</label>
        <input id="feedback-rating" name="rating" value={form.rating} onChange={handleChange} />
        {errors.rating && <p className="error">{errors.rating}</p>}
        <button type="submit">Send</button>
      </form>
      <ul>
        {submissions.map((entry, index) => (
          <li key={index}>
            {entry.name} – {entry.rating} – {entry.text}
          </li>
        ))}
      </ul>
      <p>Current name: {form.name}</p>
    </div>
  );
}