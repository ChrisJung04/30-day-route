import { useState } from 'react';

// An image that swaps to backupSrc once if its own file is missing, so the
// page never shows a broken image icon.
export default function FallbackImage({ src, backupSrc, alt, className }) {
  const [useBackup, setUseBackup] = useState(false);

  function handleError() {
    if (backupSrc) {
      setUseBackup(true);
    }
  }

  return (
    <img className={className} src={useBackup ? backupSrc : src} alt={alt}
      width="640" height="360" onError={useBackup ? undefined : handleError} />
  );
}
