import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import PageLayout from '../layout/PageLayout';
import LoadingScreen from '../common/LoadingScreen';

// Wraps every page after Home. While Firebase checks the login it shows a
// spinner; if nobody is logged in it sends the user Home and remembers the
// page they wanted so they land there after logging in.
export default function RequireAuth() {
  const { user, authChecked } = useAuth();
  const location = useLocation();

  if (!authChecked) {
    return (
      <PageLayout title="One moment" tagline="Checking your account.">
        <LoadingScreen text="Checking your account…" />
      </PageLayout>
    );
  }

  if (!user) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
