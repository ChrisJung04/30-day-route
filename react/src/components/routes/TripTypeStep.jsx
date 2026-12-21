import StepHeading from './StepHeading';
import ChoiceCard from './ChoiceCard';

// Step 1: the four trip types.
export default function TripTypeStep({ tripTypes, moveFocus }) {
  return (
    <section>
      <StepHeading moveFocus={moveFocus}>Step 1: Pick a trip type</StepHeading>
      <p>Choose the kind of trip you want. Next you will pick a region, then get your full route.</p>
      <ul className="card-grid four">
        {tripTypes.map((tripType) => (
          <ChoiceCard key={tripType.id} card={{
            to: '/routes/' + tripType.id,
            title: tripType.name,
            subtitle: tripType.tagline,
            image: tripType.image
          }} />
        ))}
      </ul>
    </section>
  );
}
