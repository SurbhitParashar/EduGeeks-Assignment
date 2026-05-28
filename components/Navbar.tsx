'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/', label: 'Assistant' },
  { href: '/register', label: 'Register' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

        .nav-root {
          position: sticky;
          top: 0;
          z-index: 50;
          height: 56px;
          background: #F7F4EF;
          border-bottom: 1px solid #E4DDD5;
          display: flex;
          align-items: center;
          padding: 0 2rem;
          font-family: 'DM Sans', sans-serif;
        }

        .nav-inner {
          width: 100%;
          max-width: 1080px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          font-family: 'DM Serif Display', serif;
          font-size: 1.25rem;
          color: #1C1917;
          text-decoration: none;
          letter-spacing: -0.01em;
        }

        .nav-logo span { color: #C2704B; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          position: relative;
          padding: 0.375rem 0.75rem;
          font-size: 0.875rem;
          font-weight: 400;
          color: #6B5F58;
          text-decoration: none;
          border-radius: 6px;
          transition: color 0.15s, background 0.15s;
        }

        .nav-link:hover {
          color: #1C1917;
          background: #EFE9E2;
        }

        .nav-link.active {
          color: #C2704B;
          font-weight: 500;
          background: #FDF7F4;
        }
      `}</style>

      <nav className="nav-root">
        <div className="nav-inner">
          <Link href="/" className="nav-logo">
            Edu<span>Geeks</span>
          </Link>

          <ul className="nav-links">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`nav-link${pathname === href ? ' active' : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}