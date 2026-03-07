import React, { useState } from 'react';
import { sendMessage } from '../api/messageApi';
import '../styles/MessageForm.css';

const MessageForm = () => {
  const [to, setTo] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setLoading(true);

    try {
      await sendMessage(to, message);
      setStatus({ type: 'success', text: 'Message sent successfully!' });
      setTo('');
      setMessage('');
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Failed to send message';
      setStatus({ type: 'error', text: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="message-form-container">
      <h2>Send WhatsApp Message</h2>
      <form onSubmit={handleSubmit} className="message-form">
        <label>
          To (WhatsApp number with country code):
          <input
            type="text"
            placeholder="+1234567890"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            required
          />
        </label>
        <label>
          Message:
          <textarea
            placeholder="Enter your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={4}
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send'}
        </button>
      </form>
      {status && (
        <div
          className={`message-status ${
            status.type === 'success' ? 'success' : 'error'
          }`}
        >
          {status.text}
        </div>
      )}
    </div>
  );
};

export default MessageForm;