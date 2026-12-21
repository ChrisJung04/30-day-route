import Spinner from './Spinner';

// Shows the user what is happening: a spinner while waiting on Firebase,
// a green message when something worked, or a red one with the error.
// type: 'working', 'success', 'error' or '' (nothing shown), text: string.
// The element always stays on the page so screen readers announce changes.
export default function StatusMessage({ type, text }) {
  const className = type ? 'status status-' + type : 'status';

  return (
    <p className={className} role="status" aria-live="polite">
      {type === 'working' && <Spinner />}
      {type ? text : ''}
    </p>
  );
}
