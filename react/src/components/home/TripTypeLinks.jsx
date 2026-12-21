import { Link } from 'react-router-dom';

// The four trip types on Home. Each card jumps straight to Step 2 of the
// route finder for that trip type.
const TRIP_TYPES = [
  { id: 'party', title: 'Party', subtitle: 'nightlife, clubs, festivals' },
  { id: 'ski', title: 'Ski', subtitle: 'resorts and powder' },
  { id: 'nature', title: 'Nature', subtitle: 'hiking, parks, wildlife' },
  { id: 'culture', title: 'Culture / Food', subtitle: 'history, cities, cuisine' }
];

export default function TripTypeLinks() {
  return (
    <section aria-labelledby="types-title">
      <h2 id="types-title">Step 1: Pick a trip type</h2>
      <ul className="card-grid four">
        {TRIP_TYPES.map((tripType) => (
          <li key={tripType.id}>
            <Link className="card" to={'/routes/' + tripType.id}>
              <img src={'img/' + tripType.id + '.jpg'} width="640" height="360" alt="" />
              <span className="card-body">
                <span className="card-title">{tripType.title}</span>
                <span className="card-sub">{tripType.subtitle}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
