'use client';

const stats = [
  {
    key: 'students',
    label: 'Total students',
    value: 124,
    delta: '+12 this week',
    positive: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    key: 'quizzes',
    label: 'Quiz requests',
    value: 89,
    delta: '+7 today',
    positive: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    key: 'notifications',
    label: 'Notifications sent',
    value: 120,
    delta: 'All delivered',
    positive: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

const activity = [
  { time: '2h ago', event: 'New course published', detail: 'Advanced Mathematics — Module 6', type: 'course' },
  { time: '4h ago', event: 'Module completed', detail: '15 students finished Module 5', type: 'milestone' },
  { time: '6h ago', event: 'Rating received', detail: 'Average satisfaction score: 4.8 / 5', type: 'rating' },
  { time: '1d ago', event: 'Feature deployed', detail: 'AI quiz generation v2.1 is live', type: 'system' },
  { time: '1d ago', event: 'New registrations', detail: '8 students joined via referral link', type: 'users' },
];

const typeColors: Record<string, string> = {
  course: '#C2704B',
  milestone: '#2B7A5A',
  rating: '#9B5E9B',
  system: '#3B6FB5',
  users: '#7A5C2B',
};

const typeIcons: Record<string, React.ReactNode> = {
  course: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  milestone: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  rating: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  system: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93l-1.41 1.41M5.34 18.66l-1.41 1.41M21 12h-2M5 12H3M18.66 18.66l-1.41-1.41M6.75 6.75L5.34 5.34M12 21v-2M12 5V3" />
    </svg>
  ),
  users: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
};

const weekData = [42, 58, 36, 71, 55, 89, 64];
const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const maxVal = Math.max(...weekData);

export default function DashboardPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        .db-root {
          min-height: 100vh;
          background: #F7F4EF;
          font-family: 'DM Sans', sans-serif;
          color: #1C1917;
        }

        .db-nav {
          border-bottom: 1px solid #E4DDD5;
          background: #F7F4EF;
          padding: 0 2rem;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .db-logo {
          font-family: 'DM Serif Display', serif;
          font-size: 1.25rem;
          color: #1C1917;
        }

        .db-logo span { color: #C2704B; }

        .db-nav-right {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .db-nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .db-nav-links a {
          font-size: 0.875rem;
          color: #6B5F58;
          text-decoration: none;
          transition: color 0.15s;
        }

        .db-nav-links a:hover { color: #1C1917; }
        .db-nav-links a.active { color: #C2704B; font-weight: 500; }

        .db-avatar {
          width: 32px;
          height: 32px;
          background: #1C1917;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          color: #F7F4EF;
          font-weight: 500;
          cursor: pointer;
        }

        .db-main {
          max-width: 1080px;
          margin: 0 auto;
          padding: 2.5rem 2rem 4rem;
        }

        .db-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 2rem;
        }

        .db-header-left {}

        .db-eyebrow {
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #C2704B;
          font-weight: 500;
          margin-bottom: 0.375rem;
        }

        .db-heading {
          font-family: 'DM Serif Display', serif;
          font-size: 2rem;
          color: #1C1917;
          margin: 0;
          letter-spacing: -0.02em;
          line-height: 1;
        }

        .db-date {
          font-size: 0.8125rem;
          color: #9E8A81;
          font-weight: 300;
        }

        .db-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .db-stat {
          background: #FFFFFF;
          border: 1px solid #E4DDD5;
          border-radius: 12px;
          padding: 1.375rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .db-stat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .db-stat-label {
          font-size: 0.8125rem;
          color: #9E8A81;
          font-weight: 400;
        }

        .db-stat-icon {
          color: #C2704B;
          display: flex;
          padding: 0.375rem;
          background: #FDF7F4;
          border-radius: 6px;
        }

        .db-stat-value {
          font-family: 'DM Serif Display', serif;
          font-size: 2.25rem;
          color: #1C1917;
          line-height: 1;
          letter-spacing: -0.02em;
          margin: 0.5rem 0 0.25rem;
        }

        .db-stat-delta {
          font-size: 0.75rem;
          color: #2B7A5A;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .db-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 1rem;
        }

        .db-card {
          background: #FFFFFF;
          border: 1px solid #E4DDD5;
          border-radius: 12px;
          padding: 1.375rem 1.5rem;
        }

        .db-card-heading {
          font-size: 0.9375rem;
          font-weight: 500;
          color: #1C1917;
          margin: 0 0 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .db-card-count {
          font-size: 0.75rem;
          color: #9E8A81;
          font-weight: 400;
        }

        .db-activity {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .db-activity-item {
          display: flex;
          align-items: flex-start;
          gap: 0.875rem;
          padding: 0.875rem 0;
          border-bottom: 1px solid #F0EBE5;
        }

        .db-activity-item:last-child { border-bottom: none; }

        .db-activity-dot {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 0.05rem;
        }

        .db-activity-text {}

        .db-activity-event {
          font-size: 0.875rem;
          font-weight: 500;
          color: #1C1917;
          margin-bottom: 0.15rem;
        }

        .db-activity-detail {
          font-size: 0.8125rem;
          color: #9E8A81;
          font-weight: 300;
        }

        .db-activity-time {
          font-size: 0.75rem;
          color: #C5BBBA;
          margin-left: auto;
          flex-shrink: 0;
          padding-top: 0.125rem;
          font-weight: 300;
        }

        .db-chart-bars {
          display: flex;
          align-items: flex-end;
          gap: 0.5rem;
          height: 140px;
          padding-top: 0.5rem;
        }

        .db-bar-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.375rem;
          height: 100%;
          justify-content: flex-end;
        }

        .db-bar {
          width: 100%;
          background: #F0EBE5;
          border-radius: 4px 4px 0 0;
          transition: background 0.15s;
          position: relative;
          cursor: default;
        }

        .db-bar.today { background: #C2704B; }

        .db-bar:hover { background: #1C1917; }
        .db-bar.today:hover { background: #A05A38; }

        .db-bar-label {
          font-size: 0.6875rem;
          color: #C5BBBA;
          font-weight: 400;
        }

        .db-bar-label.today-label { color: #C2704B; font-weight: 500; }

        .db-chart-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #F0EBE5;
        }

        .db-chart-total {
          display: flex;
          flex-direction: column;
          gap: 0.125rem;
        }

        .db-chart-total-label { font-size: 0.75rem; color: #9E8A81; }
        .db-chart-total-value { font-size: 1.125rem; font-weight: 500; color: #1C1917; }

        .db-badge {
          font-size: 0.7rem;
          font-weight: 500;
          padding: 0.25rem 0.625rem;
          border-radius: 20px;
          background: #F0FDF4;
          color: #166534;
          border: 1px solid #BBF7D0;
        }
      `}</style>

      <div className="db-root">
        

        <main className="db-main">
          <div className="db-header">
            <div className="db-header-left">
              <p className="db-eyebrow">Overview</p>
              <h1 className="db-heading">Analytics</h1>
            </div>
            <p className="db-date">{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>

          <div className="db-stats">
            {stats.map((s) => (
              <div className="db-stat" key={s.key}>
                <div className="db-stat-top">
                  <span className="db-stat-label">{s.label}</span>
                  <span className="db-stat-icon">{s.icon}</span>
                </div>
                <div className="db-stat-value">{s.value.toLocaleString()}</div>
                <div className="db-stat-delta">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="18 15 12 9 6 15" />
                  </svg>
                  {s.delta}
                </div>
              </div>
            ))}
          </div>

          <div className="db-grid">
            <div className="db-card">
              <div className="db-card-heading">
                Recent activity
                <span className="db-card-count">{activity.length} events</span>
              </div>
              <div className="db-activity">
                {activity.map((a, i) => (
                  <div className="db-activity-item" key={i}>
                    <div
                      className="db-activity-dot"
                      style={{ background: typeColors[a.type] + '18', color: typeColors[a.type] }}
                    >
                      {typeIcons[a.type]}
                    </div>
                    <div className="db-activity-text">
                      <div className="db-activity-event">{a.event}</div>
                      <div className="db-activity-detail">{a.detail}</div>
                    </div>
                    <div className="db-activity-time">{a.time}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="db-card">
              <div className="db-card-heading">
                Quiz requests
                <span className="db-badge">↑ 18%</span>
              </div>

              <div className="db-chart-bars">
                {weekData.map((val, i) => {
                  const isToday = i === 5;
                  const heightPct = (val / maxVal) * 100;
                  return (
                    <div className="db-bar-col" key={i}>
                      <div
                        className={`db-bar${isToday ? ' today' : ''}`}
                        style={{ height: `${heightPct}%` }}
                        title={`${val} requests`}
                      />
                      <span className={`db-bar-label${isToday ? ' today-label' : ''}`}>
                        {weekDays[i]}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="db-chart-meta">
                <div className="db-chart-total">
                  <span className="db-chart-total-label">This week</span>
                  <span className="db-chart-total-value">{weekData.reduce((a, b) => a + b, 0)} total</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', color: '#9E8A81' }}>
                  <div style={{ width: 10, height: 10, background: '#C2704B', borderRadius: 2 }} />
                  Today
                  <div style={{ width: 10, height: 10, background: '#F0EBE5', borderRadius: 2, marginLeft: 8 }} />
                  Prior days
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}