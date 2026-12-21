// Google's own page for changing an account password.
const GOOGLE_PASSWORD_PAGE = 'https://myaccount.google.com/signinoptions/password';

// What a logged-in user sees in the account window. Accounts are Google
// accounts, so changing the password happens on Google's site.
export default function AccountPanel({ user, onLogOut }) {
  return (
    <div className="account-panel">
      <p>You are logged in as <strong>{user.email}</strong>.</p>
      <p className="form-help">Your password is managed by your Google account, not this site.</p>
      <a className="button button-outline" href={GOOGLE_PASSWORD_PAGE} target="_blank" rel="noreferrer">
        Change your password on Google
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
      <button className="button button-solid" type="button" onClick={onLogOut}>Log out</button>
    </div>
  );
}
