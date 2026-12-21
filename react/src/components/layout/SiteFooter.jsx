import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>&copy; 2026 Chris Jung &middot; CSCI 3054, University of Mississippi</p>
      <p>
        Questions about your trip? <Link to="/contact">Contact us</Link> or email{' '}
        <a href="mailto:chrisjung3362@gmail.com">chrisjung3362@gmail.com</a>
      </p>
      <p>
        Photos from <a href="https://unsplash.com">Unsplash</a> and{' '}
        <a href="https://www.pexels.com">Pexels</a>. Route facts compiled from official tourism and park websites.
      </p>
    </footer>
  );
}
