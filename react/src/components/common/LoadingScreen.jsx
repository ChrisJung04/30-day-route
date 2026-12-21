import Spinner from './Spinner';

// Full-width "working" message used while a page waits on Firebase.
export default function LoadingScreen({ text }) {
  return (
    <p className="status status-working loading-screen" role="status">
      <Spinner />
      {text}
    </p>
  );
}
