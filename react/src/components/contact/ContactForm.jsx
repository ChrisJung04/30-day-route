import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';
import { describeFirebaseError } from '../../utils/firebaseErrors';
import { TRIP_OPTIONS } from '../../data/tripOptions';
import StatusMessage from '../common/StatusMessage';

// Firestore collection the contact messages are saved in.
const MESSAGES_PATH = 'contactMessages';

// The Contact Us form. Messages are saved to Firestore with the logged-in
// user's id, and the user sees a spinner while it sends and then either a
// confirmation or the error.
export default function ContactForm({ user }) {
  const blankForm = { name: '', email: user.email || '', trip: '', message: '' };
  const [form, setForm] = useState(blankForm);
  const [status, setStatus] = useState({ type: '', text: '' });
  const isBusy = status.type === 'working';

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const tripOption = TRIP_OPTIONS.find((option) => option.value === form.trip);
    const contactMessage = {
      name: form.name.trim(),
      email: form.email.trim(),
      trip: form.trip,
      tripName: tripOption.label,
      message: form.message.trim(),
      uid: user.uid,
      accountEmail: user.email,
      sentAt: serverTimestamp()
    };

    setStatus({ type: 'working', text: 'Sending your message…' });
    addDoc(collection(db, MESSAGES_PATH), contactMessage)
      .then((savedDoc) => {
        setForm(blankForm);
        setStatus({
          type: 'success',
          text: 'Thanks, ' + contactMessage.name + '! Your message was received and saved (reference ' +
            savedDoc.id + '). I will reply to ' + contactMessage.email + ' within two days.'
        });
      })
      .catch((error) => {
        setStatus({ type: 'error', text: 'Your message was not sent. ' + describeFirebaseError(error) });
      });
  }

  return (
    <>
      <form onSubmit={handleSubmit} aria-busy={isBusy}>
        <fieldset disabled={isBusy}>
          <legend className="visually-hidden">Your message</legend>
          <div>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" autoComplete="name" required
              value={form.name} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" autoComplete="email" required
              value={form.email} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="trip">Which trip did you pick?</label>
            <select id="trip" name="trip" value={form.trip} onChange={handleChange}>
              {TRIP_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="6" required value={form.message} onChange={handleChange} />
          </div>
          <button className="button" type="submit">Send message</button>
        </fieldset>
      </form>
      <StatusMessage type={status.type} text={status.text} />
    </>
  );
}
