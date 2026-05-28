'use client';

import { useState } from 'react';

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong';
}

const SUBJECTS = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology',
  'History', 'Literature', 'Computer Science', 'Economics',
];

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (message) setMessage('');
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email) {
      setMessage('Name and email are required.');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setMessage('Registration successful!');
        setForm({ name: '', email: '', phone: '', subject: '' });
      } else {
        setMessage(data.error || 'Registration failed.');
      }
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const isError = message && !success;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        .reg-root {
          min-height: 100vh;
          background: #F7F4EF;
          font-family: 'DM Sans', sans-serif;
          color: #1C1917;
          display: flex;
          flex-direction: column;
        }

        .reg-nav {
          border-bottom: 1px solid #E4DDD5;
          background: #F7F4EF;
          padding: 0 2rem;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .reg-logo {
          font-family: 'DM Serif Display', serif;
          font-size: 1.25rem;
          color: #1C1917;
        }

        .reg-logo span { color: #C2704B; }

        .reg-nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .reg-nav-links a {
          font-size: 0.875rem;
          color: #6B5F58;
          text-decoration: none;
          transition: color 0.15s;
        }

        .reg-nav-links a:hover { color: #1C1917; }
        .reg-nav-links a.active { color: #C2704B; font-weight: 500; }

        .reg-body {
          flex: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 0;
        }

        .reg-aside {
          background: #1C1917;
          padding: 4rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .reg-aside::before {
          content: '';
          position: absolute;
          top: -80px;
          right: -80px;
          width: 300px;
          height: 300px;
          background: #C2704B;
          opacity: 0.08;
          border-radius: 50%;
        }

        .reg-aside-eyebrow {
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #C2704B;
          font-weight: 500;
          margin-bottom: 1.25rem;
        }

        .reg-aside-heading {
          font-family: 'DM Serif Display', serif;
          font-size: 2.5rem;
          line-height: 1.1;
          color: #F7F4EF;
          margin: 0 0 1.25rem;
          letter-spacing: -0.02em;
        }

        .reg-aside-body {
          font-size: 0.9375rem;
          color: #9E8A81;
          line-height: 1.7;
          margin: 0 0 2.5rem;
          font-weight: 300;
        }

        .reg-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .reg-feature {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .reg-feature-dot {
          width: 6px;
          height: 6px;
          background: #C2704B;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 0.4rem;
        }

        .reg-feature-text {
          font-size: 0.875rem;
          color: #7A6D67;
          line-height: 1.5;
        }

        .reg-form-side {
          padding: 4rem 3.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: #FAF8F5;
        }

        .reg-form-eyebrow {
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #C2704B;
          font-weight: 500;
          margin-bottom: 0.75rem;
        }

        .reg-form-heading {
          font-family: 'DM Serif Display', serif;
          font-size: 1.875rem;
          color: #1C1917;
          margin: 0 0 0.375rem;
          letter-spacing: -0.02em;
        }

        .reg-form-sub {
          font-size: 0.875rem;
          color: #9E8A81;
          margin: 0 0 2rem;
          font-weight: 300;
        }

        .reg-fields {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .reg-field {
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .reg-label {
          font-size: 0.8125rem;
          font-weight: 500;
          color: #4A3F3A;
        }

        .reg-input {
          padding: 0.6875rem 0.875rem;
          border: 1.5px solid #E4DDD5;
          border-radius: 8px;
          background: #FFFFFF;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9375rem;
          color: #1C1917;
          outline: none;
          transition: border-color 0.15s;
          width: 100%;
          box-sizing: border-box;
        }

        .reg-input::placeholder { color: #C5BBBA; }
        .reg-input:focus { border-color: #C2704B; }

        .reg-select {
          padding: 0.6875rem 0.875rem;
          border: 1.5px solid #E4DDD5;
          border-radius: 8px;
          background: #FFFFFF;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9375rem;
          color: #1C1917;
          outline: none;
          transition: border-color 0.15s;
          width: 100%;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%239E8A81' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.875rem center;
          box-sizing: border-box;
        }

        .reg-select:focus { border-color: #C2704B; }

        .reg-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .reg-submit {
          margin-top: 0.5rem;
          padding: 0.8125rem 1.5rem;
          background: #1C1917;
          color: #F7F4EF;
          border: none;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9375rem;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
        }

        .reg-submit:hover { background: #C2704B; }
        .reg-submit:disabled { background: #D4CCC6; cursor: not-allowed; }

        .reg-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(247,244,239,0.3);
          border-top-color: #F7F4EF;
          border-radius: 50%;
          animation: reg-spin 0.7s linear infinite;
          flex-shrink: 0;
        }

        @keyframes reg-spin { to { transform: rotate(360deg); } }

        .reg-message {
          margin-top: 1rem;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          font-size: 0.875rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .reg-message.error {
          background: #FEF3F2;
          color: #991B1B;
          border: 1px solid #FECDCA;
        }

        .reg-message.success {
          background: #F0FDF4;
          color: #166534;
          border: 1px solid #BBF7D0;
        }

        .reg-login {
          margin-top: 1.5rem;
          font-size: 0.8125rem;
          color: #9E8A81;
          text-align: center;
        }

        .reg-login a {
          color: #C2704B;
          text-decoration: none;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .reg-body { grid-template-columns: 1fr; }
          .reg-aside { display: none; }
          .reg-form-side { padding: 2rem 1.5rem; }
          .reg-row { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="reg-root">
       

        <div className="reg-body">
          <aside className="reg-aside">
            <p className="reg-aside-eyebrow">Welcome aboard</p>
            <h2 className="reg-aside-heading">Start your<br />learning journey</h2>
            <p className="reg-aside-body">
              Join thousands of students using AI-powered tools to study smarter, not harder.
            </p>
            <div className="reg-features">
              {[
                'Personalized quiz generation on any topic',
                'Instant Q&A with our AI tutor',
                'Smart note summarization in seconds',
                'Track your progress over time',
              ].map((f) => (
                <div className="reg-feature" key={f}>
                  <div className="reg-feature-dot" />
                  <p className="reg-feature-text">{f}</p>
                </div>
              ))}
            </div>
          </aside>

          <div className="reg-form-side">
            <p className="reg-form-eyebrow">New student</p>
            <h1 className="reg-form-heading">Create your account</h1>
            <p className="reg-form-sub">It takes less than a minute.</p>

            <div className="reg-fields">
              <div className="reg-field">
                <label className="reg-label">Full name</label>
                <input
                  className="reg-input"
                  type="text"
                  name="name"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="reg-field">
                <label className="reg-label">Email address</label>
                <input
                  className="reg-input"
                  type="email"
                  name="email"
                  placeholder="jane@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="reg-row">
                <div className="reg-field">
                  <label className="reg-label">Phone <span style={{ color: '#B8AFA9', fontWeight: 300 }}>(optional)</span></label>
                  <input
                    className="reg-input"
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="reg-field">
                  <label className="reg-label">Subject interest</label>
                  <select
                    className="reg-select"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                  >
                    <option value="">Select one</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                className="reg-submit"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="reg-spinner" />
                    Creating account
                  </>
                ) : (
                  'Create account'
                )}
              </button>

              {message && (
                <div className={`reg-message ${isError ? 'error' : 'success'}`}>
                  {isError ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  )}
                  {message}
                </div>
              )}
            </div>

            <p className="reg-login">Already registered? <a href="/">Go to Assistant →</a></p>
          </div>
        </div>
      </div>
    </>
  );
}