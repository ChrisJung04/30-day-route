import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { fetchTripTypes } from '../utils/routeData';
import PageLayout from '../components/layout/PageLayout';
import LoadingScreen from '../components/common/LoadingScreen';
import ProgressSteps from '../components/routes/ProgressSteps';
import LoadError from '../components/routes/LoadError';
import TripTypeStep from '../components/routes/TripTypeStep';
import RegionStep from '../components/routes/RegionStep';
import RouteStep from '../components/routes/RouteStep';

// The two-step route finder. The trip types are loaded from Firestore once,
// then the address decides which step to show:
//   /routes                    Step 1, pick a trip type
//   /routes/ski                Step 2, pick a region
//   /routes/ski/ski-alps       Step 3, the full route
export default function RoutesPage() {
  const { typeId, regionId } = useParams();
  const location = useLocation();
  const [data, setData] = useState({ status: 'loading', tripTypes: [], error: null });

  function loadTripTypes() {
    fetchTripTypes()
      .then((tripTypes) => setData({ status: 'ready', tripTypes: tripTypes, error: null }))
      .catch((error) => setData({ status: 'error', tripTypes: [], error: error }));
  }

  useEffect(loadTripTypes, []);

  function retry() {
    setData({ status: 'loading', tripTypes: [], error: null });
    loadTripTypes();
  }

  const tripType = data.tripTypes.find((type) => type.id === typeId);
  const region = tripType ? tripType.regions.find((place) => place.id === regionId) : undefined;
  // Only move focus when the user clicked to a new step, not on page load.
  const moveFocus = Boolean(location.state && location.state.fromStep);

  let currentStep = 1;
  let title = 'Find Your Route';
  let tagline = 'Step 1: pick the kind of trip you want.';
  if (region) {
    currentStep = 3;
    title = '30-Day ' + tripType.name + ' Route: ' + region.name;
    tagline = region.areas.join(', ') + ' · Best time: ' + region.season;
  } else if (tripType) {
    currentStep = 2;
    title = tripType.name + ' Trips';
    tagline = 'Step 2: choose where you want to go (' + tripType.tagline + ').';
  }

  // An address with a trip type or region that doesn't exist (like /routes/surf).
  const isUnknown = data.status === 'ready' && ((typeId && !tripType) || (regionId && !region));

  let content;
  if (data.status === 'loading') {
    content = <LoadingScreen text="Loading routes from the database…" />;
  } else if (data.status === 'error') {
    content = <LoadError error={data.error} onRetry={retry} />;
  } else if (isUnknown) {
    content = (
      <section>
        <h2>Route not found</h2>
        <p>We couldn&rsquo;t find that route. <Link to="/routes">Start again from Step 1</Link>.</p>
      </section>
    );
  } else if (region) {
    content = <RouteStep tripType={tripType} region={region} moveFocus={moveFocus} />;
  } else if (tripType) {
    content = <RegionStep tripType={tripType} moveFocus={moveFocus} />;
  } else {
    content = <TripTypeStep tripTypes={data.tripTypes} moveFocus={moveFocus} />;
  }

  return (
    <PageLayout title={title} tagline={tagline}>
      <ProgressSteps currentStep={currentStep} />
      {content}
    </PageLayout>
  );
}
