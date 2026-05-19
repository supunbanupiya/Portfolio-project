import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, MapPin, Send, Sparkles } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import Alert from '../components/ui/Alert.jsx';
import { clearContactState, submitContact } from '../features/contact/contactSlice.js';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  serviceType: 'both',
  message: ''
};

export default function Contact() {
  const dispatch = useDispatch();
  const { submitting, successMessage, error } = useSelector((state) => state.contact);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    return () => dispatch(clearContactState());
  }, [dispatch]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(submitContact(form));
    if (submitContact.fulfilled.match(result)) {
      setForm(initialForm);
    }
  };

  return (
    <section className="page-section container contact-page">
      <SectionTitle
        eyebrow="Contact"
        title="Tell me what you want to build or score"
        text="Use the form for software projects, music composition work, or a combined creative-tech collaboration."
      />

      <div className="contact-grid">
        <div className="glass-card contact-info">
          <span className="hero-kicker"><Sparkles size={16} /> Fast reply for clear briefs</span>
          <h3>Good projects start with a clear message.</h3>
          <p>
            Share your goal, deadline, budget range, and references. If it is a music project, include mood, genre, length, and usage.
          </p>
          <div className="contact-line"><Mail /> suppazproductions@gmail.com</div>
          <div className="contact-line"><MapPin /> Remote worldwide</div>
        </div>

        <form className="contact-form glass-card" onSubmit={handleSubmit}>
          {successMessage && <Alert type="success">{successMessage}</Alert>}
          {error && <Alert type="error">{error}</Alert>}

          <div className="form-grid">
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            </label>
          </div>

          <label>
            Subject
            <input name="subject" value={form.subject} onChange={handleChange} placeholder="Project title or enquiry" required />
          </label>

          <label>
            Service type
            <select name="serviceType" value={form.serviceType} onChange={handleChange}>
              <option value="both">Software + Music</option>
              <option value="software">Software Engineering</option>
              <option value="music">Music Composition</option>
              <option value="other">Other</option>
            </select>
          </label>

          <label>
            Message
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your idea..." rows="6" required />
          </label>

          <button className="btn btn-primary" disabled={submitting}>
            <Send size={18} /> {submitting ? 'Sending...' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
}
