import { Link } from 'react-router-dom';
import StepHeading from './StepHeading';
import FallbackImage from './FallbackImage';
import RouteTable from './RouteTable';
import RouteDetails from './RouteDetails';

// Step 3: the full 30-day route for one region.
export default function RouteStep({ tripType, region, moveFocus }) {
  return (
    <>
      <Link className="button back-button" to={'/routes/' + tripType.id} state={{ fromStep: true }}>
        &larr; Back to {tripType.name} regions
      </Link>
      <section>
        <StepHeading moveFocus={moveFocus}>{region.name}: {region.tagline}</StepHeading>
        <p>{region.intro}</p>
        <figure>
          <FallbackImage src={region.image} backupSrc={tripType.image} alt={region.imageAlt} />
          <figcaption>Stops: {region.areas.join(', ')}.</figcaption>
        </figure>
        <RouteTable region={region} />
      </section>
      <RouteDetails region={region} />
      <div className="route-actions">
        <Link className="button button-outline" to="/routes" state={{ fromStep: true }}>Pick a different trip type</Link>
        <Link to="/info">Packing, visas and etiquette &rarr;</Link>
      </div>
    </>
  );
}
