import { Link } from 'react-router-dom';
import StepHeading from './StepHeading';
import ChoiceCard from './ChoiceCard';
import FallbackImage from './FallbackImage';

// Step 2: describes the trip type the user picked and lists its regions.
export default function RegionStep({ tripType, moveFocus }) {
  return (
    <>
      <Link className="button back-button" to="/routes" state={{ fromStep: true }}>&larr; All trip types</Link>
      <section>
        <StepHeading moveFocus={moveFocus}>{tripType.name} trips</StepHeading>
        <FallbackImage className="section-image" src={tripType.image} alt={tripType.imageAlt} />
        <p>{tripType.description}</p>
      </section>
      <section>
        <h2>Step 2: Pick a region</h2>
        <ul className="card-grid">
          {tripType.regions.map((region) => (
            <ChoiceCard key={region.id} card={{
              to: '/routes/' + tripType.id + '/' + region.id,
              title: region.name,
              subtitle: region.tagline,
              areas: region.areas.join(', '),
              season: region.season,
              image: region.image,
              backupImage: tripType.image
            }} />
          ))}
        </ul>
      </section>
    </>
  );
}
