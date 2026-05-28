'use client';

import { useState } from 'react';

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong';
}

const MODES = [
  {
    value: 'answer',
    label: 'Answer',
    description: 'Ask anything',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" />
      </svg>
    ),
  },
  {
    value: 'quiz',
    label: 'Quiz',
    description: 'Test yourself',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    value: 'summary',
    label: 'Summarize',
    description: 'Condense notes',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
];

const PLACEHOLDERS: Record<string, string> = {
  answer: 'What is the difference between mitosis and meiosis?',
  quiz: 'Paste your notes on the French Revolution here...',
  summary: 'Enter the chapter or lecture notes you want condensed...',
};

export default function Home() {
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [mode, setMode] = useState('answer');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!message.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, mode }),
      });
      const data = await res.json();
      setReply(data.success ? data.reply : 'Error: ' + (data.error || 'Something went wrong'));
    } catch (error) {
      setReply('Error: ' + getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        .eg-root {
          min-height: 100vh;
          background: #F7F4EF;
          font-family: 'DM Sans', sans-serif;
          color: #1C1917;
        }

        .eg-nav {
          border-bottom: 1px solid #E4DDD5;
          background: #F7F4EF;
          padding: 0 2rem;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .eg-logo {
          font-family: 'DM Serif Display', serif;
          font-size: 1.25rem;
          color: #1C1917;
          letter-spacing: -0.01em;
        }

        .eg-logo span {
          color: #C2704B;
        }

        .eg-nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .eg-nav-links a {
          font-size: 0.875rem;
          color: #6B5F58;
          text-decoration: none;
          font-weight: 400;
          transition: color 0.15s;
        }

        .eg-nav-links a:hover { color: #1C1917; }

        .eg-nav-links a.active {
          color: #C2704B;
          font-weight: 500;
        }

        .eg-main {
          max-width: 720px;
          margin: 0 auto;
          padding: 4rem 2rem 6rem;
        }

        .eg-eyebrow {
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #C2704B;
          margin-bottom: 0.75rem;
        }

        .eg-heading {
          font-family: 'DM Serif Display', serif;
          font-size: 2.75rem;
          line-height: 1.1;
          color: #1C1917;
          margin: 0 0 0.5rem;
          letter-spacing: -0.02em;
        }

        .eg-subheading {
          font-size: 1rem;
          color: #6B5F58;
          margin: 0 0 2.5rem;
          font-weight: 300;
          line-height: 1.6;
        }

        .eg-mode-tabs {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }

        .eg-mode-btn {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.25rem;
          padding: 0.875rem 1rem;
          border: 1.5px solid #E4DDD5;
          border-radius: 10px;
          background: #FAF8F5;
          cursor: pointer;
          transition: all 0.15s;
          text-align: left;
        }

        .eg-mode-btn:hover {
          border-color: #C2704B;
          background: #FDF7F4;
        }

        .eg-mode-btn.active {
          border-color: #C2704B;
          background: #FDF7F4;
        }

        .eg-mode-icon {
          color: #9E8A81;
          margin-bottom: 0.125rem;
          display: flex;
        }

        .eg-mode-btn.active .eg-mode-icon { color: #C2704B; }

        .eg-mode-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: #1C1917;
        }

        .eg-mode-desc {
          font-size: 0.75rem;
          color: #9E8A81;
        }

        .eg-textarea-wrap {
          position: relative;
          margin-bottom: 1rem;
        }

        .eg-textarea {
          width: 100%;
          min-height: 160px;
          border: 1.5px solid #E4DDD5;
          border-radius: 12px;
          background: #FFFFFF;
          padding: 1rem 1.125rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9375rem;
          color: #1C1917;
          resize: vertical;
          outline: none;
          transition: border-color 0.15s;
          box-sizing: border-box;
          line-height: 1.65;
        }

        .eg-textarea::placeholder { color: #B8AFA9; }
        .eg-textarea:focus { border-color: #C2704B; }

        .eg-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .eg-char-count {
          font-size: 0.75rem;
          color: #B8AFA9;
        }

        .eg-submit {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: #1C1917;
          color: #F7F4EF;
          border: none;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9375rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s;
        }

        .eg-submit:hover { background: #C2704B; }
        .eg-submit:disabled { background: #D4CCC6; cursor: not-allowed; }

        .eg-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(247,244,239,0.3);
          border-top-color: #F7F4EF;
          border-radius: 50%;
          animation: eg-spin 0.7s linear infinite;
        }

        @keyframes eg-spin { to { transform: rotate(360deg); } }

        .eg-reply {
          margin-top: 2.5rem;
          padding: 0;
          border-top: 1px solid #E4DDD5;
        }

        .eg-reply-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #C2704B;
          margin: 1.5rem 0 1rem;
        }

        .eg-reply-label::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #E4DDD5;
        }

        .eg-reply-body {
          font-size: 0.9375rem;
          line-height: 1.75;
          color: #2C2420;
          white-space: pre-wrap;
          background: #FFFFFF;
          border: 1px solid #E4DDD5;
          border-radius: 12px;
          padding: 1.25rem 1.375rem;
        }
      `}</style>

      <div className="eg-root">
        

        <main className="eg-main">
          <p className="eg-eyebrow">AI Learning Assistant</p>
          <h1 className="eg-heading">What do you want<br />to learn today?</h1>
          <p className="eg-subheading">
            Ask a question, generate a practice quiz, or get your notes distilled into clear summaries.
          </p>

          <div className="eg-mode-tabs">
            {MODES.map((m) => (
              <button
                key={m.value}
                className={`eg-mode-btn${mode === m.value ? ' active' : ''}`}
                onClick={() => setMode(m.value)}
              >
                <span className="eg-mode-icon">{m.icon}</span>
                <span className="eg-mode-label">{m.label}</span>
                <span className="eg-mode-desc">{m.description}</span>
              </button>
            ))}
          </div>

          <div className="eg-textarea-wrap">
            <textarea
              className="eg-textarea"
              placeholder={PLACEHOLDERS[mode]}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div className="eg-actions">
            <span className="eg-char-count">
              {message.length > 0 ? `${message.length} characters` : ''}
            </span>
            <button
              className="eg-submit"
              onClick={handleSubmit}
              disabled={loading || !message.trim()}
            >
              {loading ? (
                <>
                  <div className="eg-spinner" />
                  Generating
                </>
              ) : (
                <>
                  Generate
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </button>
          </div>

          {reply && (
            <div className="eg-reply">
              <div className="eg-reply-label">Response</div>
              <div className="eg-reply-body">{reply}</div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}