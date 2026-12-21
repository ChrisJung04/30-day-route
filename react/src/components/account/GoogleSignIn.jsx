import { useState } from 'react';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase';
import { describeFirebaseError } from '../../utils/firebaseErrors';
import StatusMessage from '../common/StatusMessage';

// Logs in with a Google account in a popup. The first time someone does
// this, Firebase creates their account, so it is also a sign up.
export default function GoogleSignIn({ onLoggedIn }) {
  const [status, setStatus] = useState({ type: '', text: '' });

  function handleClick() {
    setStatus({ type: 'working', text: 'Waiting for Google…' });
    signInWithPopup(auth, new GoogleAuthProvider())
      .then((result) => onLoggedIn(result.user.email))
      .catch((error) => setStatus({ type: 'error', text: describeFirebaseError(error) }));
  }

  return (
    <div className="google-block">
      <button className="button button-google" type="button" onClick={handleClick}
        disabled={status.type === 'working'}>
        Continue with Google
      </button>
      <StatusMessage type={status.type} text={status.text} />
    </div>
  );
}
