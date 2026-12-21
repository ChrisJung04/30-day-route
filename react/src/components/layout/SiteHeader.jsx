import { Link } from 'react-router-dom';

export default function SiteHeader({ siteName, title, tagline }) {
  return (
    <header className="site-header">
      <Link className="brand" to="/">{siteName}</Link>
      <h1>{title}</h1>
      <p className="tagline">{tagline}</p>
    </header>
  );
}
