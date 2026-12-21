import { describeFirebaseError } from '../../utils/firebaseErrors';

// Shown when the routes can't be loaded from Firebase, with a retry button.
export default function LoadError({ error, onRetry }) {
  return (
    <div className="error-message" role="alert">
      <p>Sorry, the routes could not be loaded.</p>
      <p>{describeFirebaseError(error)}</p>
      <button className="button" type="button" onClick={onRetry}>Try again</button>
    </div>
  );
}
