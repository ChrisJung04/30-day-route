import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import PageLayout from '../components/layout/PageLayout';
import Hero from '../components/home/Hero';
import AboutSite from '../components/home/AboutSite';
import AccountBox from '../components/home/AccountBox';
import TripTypeLinks from '../components/home/TripTypeLinks';

// The landing page, the only page open to logged-out users. If RequireAuth
// sent the user here, location.state.from holds the page they wanted.
export default function HomePage() {
  const { user, authChecked, openAccountDialog } = useAuth();
  const location = useLocation();
  const wantedPage = location.state ? location.state.from : '';

  // Explain why the user ended up here and open the login window for them.
  useEffect(() => {
    if (authChecked && !user && wantedPage) {
      openAccountDialog('Please log in to see that page.');
    }
  }, [authChecked, user, wantedPage, openAccountDialog]);

  // Once they log in, take them to the page they wanted.
  if (user && wantedPage) {
    return <Navigate to={wantedPage} replace />;
  }

  return (
    <PageLayout title="The 30-Day Route" tagline="Pick your kind of trip, pick a region, get a month-long route."
      tabTitle="Month-Long Backpacking Routes">
      <Hero />
      <div className="home-columns">
        <AboutSite />
        <AccountBox />
      </div>
      <TripTypeLinks />
    </PageLayout>
  );
}
