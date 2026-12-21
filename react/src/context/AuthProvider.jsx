import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { describeFirebaseError } from '../utils/firebaseErrors';
import { AuthContext } from './AuthContext';

const NO_STATUS = { type: '', text: '' };

// Keeps track of who is logged in and controls the account window, so every
// page and the nav bar stay in sync when the user logs in or out.
export default function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [accountStatus, setAccountStatus] = useState(NO_STATUS);
  const [dialog, setDialog] = useState({ isOpen: false, notice: '' });

  // Firebase calls this once when the app loads and again on every log in / log out.
  useEffect(() => {
    const stopListening = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthChecked(true);
    });
    return stopListening;
  }, []);

  // useCallback keeps these the same function between renders, so pages can
  // list them as effect dependencies without the effect re-running.
  const openAccountDialog = useCallback((notice) => {
    setDialog({ isOpen: true, notice: notice || '' });
  }, []);

  const closeAccountDialog = useCallback(() => {
    setDialog({ isOpen: false, notice: '' });
  }, []);

  // Shows a message in the "Your account" box on Home.
  // type: 'working', 'success' or 'error' ('' clears it), text: string.
  function showAccountStatus(type, text) {
    setAccountStatus({ type: type, text: text });
  }

  // Goes to Home first so the protected pages don't bounce the user to the
  // login window while Firebase is logging them out.
  function logOut() {
    closeAccountDialog();
    navigate('/');
    showAccountStatus('working', 'Logging out…');
    signOut(auth)
      .then(() => showAccountStatus('success', 'You have been logged out.'))
      .catch((error) => showAccountStatus('error', describeFirebaseError(error)));
  }

  const value = {
    user,
    authChecked,
    accountStatus,
    showAccountStatus,
    dialog,
    openAccountDialog,
    closeAccountDialog,
    logOut
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
