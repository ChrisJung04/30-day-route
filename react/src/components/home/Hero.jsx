import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h2 id="hero-title">Plan your month abroad</h2>
      <p>Pick your kind of trip, pick a region, and get a month-long backpacking route.</p>
      <Link className="button" to="/routes">Find your route &rarr;</Link>
      <p className="credit">16 month-long routes across 6 continents</p>
    </section>
  );
}
