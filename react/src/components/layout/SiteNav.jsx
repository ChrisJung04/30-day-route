import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/routes', label: 'Find Your Route' },
  { to: '/info', label: 'Travel Info' },
  { to: '/contact', label: 'Contact Us' }
];

// Main navigation. NavLink adds aria-current="page" to the link for the page
// the user is on. The account buttons change depending on whether they are logged in.
export default function SiteNav() {
  const { user, openAccountDialog, logOut } = useAuth();

  return (
    <nav className="site-nav" aria-label="Main">
      <ul>
        {NAV_LINKS.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to} end={link.to === '/'}>{link.label}</NavLink>
          </li>
        ))}
        <li>
          <button className="nav-button" type="button" onClick={() => openAccountDialog('')}>
            {user ? 'Account' : 'Log in / Sign up'}
          </button>
        </li>
        {user && (
          <li>
            <button className="nav-button" type="button" onClick={logOut}>Log out</button>
          </li>
        )}
      </ul>
    </nav>
  );
}
