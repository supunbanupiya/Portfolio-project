import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BarChart3, CheckCircle2, Inbox, Mail, Music2, Send, Trash2 } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle.jsx';
import Loader from '../components/ui/Loader.jsx';
import Alert from '../components/ui/Alert.jsx';
import {
  deleteMessage,
  fetchDashboardStats,
  fetchMessages,
  sendCustomerEmail,
  updateMessageStatus
} from '../features/contact/contactSlice.js';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const {
    messages,
    stats,
    loadingMessages,
    sendingEmail,
    emailSuccessMessage,
    error
  } = useSelector((state) => state.contact);

  const [emailForm, setEmailForm] = useState({
    recipient: '',
    subject: '',
    body: ''
  });

  useEffect(() => {
    dispatch(fetchDashboardStats());
    dispatch(fetchMessages());
  }, [dispatch]);

  const handleEmailChange = (event) => {
    const { name, value } = event.target;
    setEmailForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEmailSubmit = async (event) => {
    event.preventDefault();

    const result = await dispatch(sendCustomerEmail(emailForm));

    if (sendCustomerEmail.fulfilled.match(result)) {
      setEmailForm({
        recipient: '',
        subject: '',
        body: ''
      });
    }
  };

  const prepareReply = (message) => {
    setEmailForm({
      recipient: message.email,
      subject: `Re: ${message.subject}`,
      body: `Hi ${message.name},\n\nThank you for contacting me about ${message.service_type}.\n\n`
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <section className="page-section container dashboard-page">
      <SectionTitle
        eyebrow="Dashboard"
        title={`Welcome, ${user?.name || 'Owner'}`}
        text="Review contact messages from software clients, music collaborators, and creative partners."
      />

      {error && <Alert type="error">{error}</Alert>}
      {emailSuccessMessage && <Alert type="success">{emailSuccessMessage}</Alert>}

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <Inbox />
          <strong>{stats?.newMessages ?? '-'}</strong>
          <span>New messages</span>
        </div>

        <div className="dashboard-stat">
          <CheckCircle2 />
          <strong>{stats?.totalMessages ?? '-'}</strong>
          <span>Total messages</span>
        </div>

        <div className="dashboard-stat">
          <BarChart3 />
          <strong>{stats?.totalProjects ?? '-'}</strong>
          <span>Projects</span>
        </div>

        <div className="dashboard-stat">
          <Music2 />
          <strong>{stats?.totalTracks ?? '-'}</strong>
          <span>Tracks</span>
        </div>
      </div>

      <div className="dashboard-panel glass-card email-panel">
        <div className="panel-heading">
          <div>
            <h3>
              <Mail size={20} /> Send email to customer
            </h3>
            <p className="muted-text">
              Only the logged-in owner can send emails from this dashboard.
            </p>
          </div>
        </div>

        <form className="email-form" onSubmit={handleEmailSubmit}>
          <div className="form-grid">
            <label>
              Recipient email
              <input
                name="recipient"
                type="email"
                value={emailForm.recipient}
                onChange={handleEmailChange}
                placeholder="customer@example.com"
                required
              />
            </label>

            <label>
              Subject
              <input
                name="subject"
                value={emailForm.subject}
                onChange={handleEmailChange}
                placeholder="Project discussion / Music collaboration"
                required
              />
            </label>
          </div>

          <label>
            Email body
            <textarea
              name="body"
              rows="7"
              value={emailForm.body}
              onChange={handleEmailChange}
              placeholder="Write your message to the customer here..."
              required
            />
          </label>

          <button className="btn btn-primary" type="submit" disabled={sendingEmail}>
            <Send size={16} /> {sendingEmail ? 'Sending...' : 'Send email'}
          </button>
        </form>
      </div>

      <div className="dashboard-panel glass-card">
        <div className="panel-heading">
          <h3>Contact messages</h3>
          <button className="btn btn-outline small" onClick={() => dispatch(fetchMessages())}>
            Refresh
          </button>
        </div>

        {loadingMessages ? (
          <Loader label="Loading messages" />
        ) : (
          <div className="message-list">
            {!messages.length && <p className="empty-state">No messages yet.</p>}

            {messages.map((message) => (
              <article className="message-card" key={message.id}>
                <div className="message-head">
                  <div>
                    <span className={`status status-${message.status}`}>
                      {message.status}
                    </span>
                    <h4>{message.subject}</h4>
                    <p>
                      {message.name} · {message.email} · {message.service_type}
                    </p>
                  </div>

                  <span className="message-date">
                    {new Date(message.created_at).toLocaleString()}
                  </span>
                </div>

                <p>{message.message}</p>

                <div className="message-actions">
                  <button onClick={() => prepareReply(message)}>
                    <Mail size={15} /> Reply email
                  </button>

                  <button
                    onClick={() =>
                      dispatch(updateMessageStatus({ id: message.id, status: 'read' }))
                    }
                  >
                    Mark read
                  </button>

                  <button
                    onClick={() =>
                      dispatch(updateMessageStatus({ id: message.id, status: 'replied' }))
                    }
                  >
                    Mark replied
                  </button>

                  <button
                    className="danger"
                    onClick={() => dispatch(deleteMessage(message.id))}
                  >
                    <Trash2 size={15} /> Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}