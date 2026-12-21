import { useAuth } from '../../context/useAuth';
import GoogleSignIn from './GoogleSignIn';
import AccountPanel from './AccountPanel';

// The account window that opens over the page. Logged-out users see the
// Google login; logged-in users see their account and the log out button.
export default function AccountDialog() {
  const { user, dialog, closeAccountDialog, showAccountStatus, logOut } = useAuth();

  function finishLogin(email) {
    closeAccountDialog();
    showAccountStatus('success', 'You are logged in as ' + email + '.');
  }

  // Escape or a click on the dark area around the window closes it.
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      closeAccountDialog();
    }
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      closeAccountDialog();
    }
  }

  return (
    <div className="dialog-backdrop" onClick={handleBackdropClick} onKeyDown={handleKeyDown}>
      <div className="account-dialog" role="dialog" aria-modal="true" aria-labelledby="account-dialog-title">
        <div className="dialog-top">
          <h2 id="account-dialog-title">{user ? 'Your account' : 'Log in'}</h2>
          <button className="close-button" type="button" aria-label="Close the account window"
            onClick={closeAccountDialog} autoFocus>
            &times;
          </button>
        </div>

        {dialog.notice && <p className="dialog-notice">{dialog.notice}</p>}

        {user
          ? <AccountPanel user={user} onLogOut={logOut} />
          : <LoginPanel onLoggedIn={finishLogin} />}
      </div>
    </div>
  );
}

// What a logged-out user sees: how accounts work and the Google button.
function LoginPanel({ onLoggedIn }) {
  return (
    <>
      <p className="form-help">
        Log in with your Google account to see every route, the travel info and the contact form.
        New here? Signing in with Google for the first time creates your free account.
      </p>
      <GoogleSignIn onLoggedIn={onLoggedIn} />
    </>
  );
}
