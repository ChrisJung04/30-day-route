import { Link } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import StatusMessage from '../common/StatusMessage';

// The "Your account" box on Home. Shows a log in button or the logged-in
// email, plus any message about logging in or out.
export default function AccountBox() {
  const { user, authChecked, accountStatus, openAccountDialog, logOut } = useAuth();

  return (
    <section className="login" aria-labelledby="account-title">
      <h2 id="account-title">Your account</h2>
      {!authChecked && <p>Checking your account&hellip;</p>}
      {authChecked && !user && (
        <>
          <p>Log in with Google to open every route, the travel info and the contact form. Your first login creates your free account.</p>
          <button className="button button-solid" type="button" onClick={() => openAccountDialog('')}>
            Log in / Sign up
          </button>
        </>
      )}
      {user && (
        <>
          <p>You are logged in as <strong>{user.email}</strong>.</p>
          <p className="account-actions">
            <Link className="button button-solid" to="/routes">Find your route &rarr;</Link>
            <button className="button button-outline" type="button" onClick={logOut}>Log out</button>
          </p>
        </>
      )}
      <StatusMessage type={accountStatus.type} text={accountStatus.text} />
    </section>
  );
}
