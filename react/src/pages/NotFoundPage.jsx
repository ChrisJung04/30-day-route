import { Link } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';

export default function NotFoundPage() {
  return (
    <PageLayout title="Page not found" tagline="That page doesn't exist.">
      <section>
        <h2>We couldn&rsquo;t find that page</h2>
        <p>The link may be old or mistyped. <Link to="/">Go back to Home</Link> or <Link to="/routes">find your route</Link>.</p>
      </section>
    </PageLayout>
  );
}
