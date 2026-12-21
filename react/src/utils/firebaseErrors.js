// Plain-language versions of the Firebase errors users are most likely to hit.
const FRIENDLY_ERRORS = {
  'auth/user-disabled': 'This account has been turned off.',
  'auth/too-many-requests': 'Too many tries. Wait a few minutes and try again.',
  'auth/network-request-failed': 'Could not reach the server. Check your internet connection.',
  'auth/popup-closed-by-user': 'The Google window was closed before you finished signing in.',
  'auth/cancelled-popup-request': 'The Google window was closed before you finished signing in.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow popups for this site and try again.',
  'auth/unauthorized-domain': 'This website is not on the Firebase list of approved domains yet.',
  'auth/account-exists-with-different-credential': 'That email is already linked to a different sign-in method.',
  'auth/operation-not-allowed': 'Google sign-in is turned off for this site right now.',
  'unavailable': 'Could not reach the database. Check your internet connection and try again.',
  'no-data': 'The route data has not been uploaded to the database yet.',
  'permission-denied': 'You don\'t have permission to do that. Try logging out and back in.'
};

// Builds the message to show for a Firebase error: a plain-language sentence
// plus Firebase's own error code so the exact problem is still visible.
// error: the error object from a Firebase .catch(). Returns a string.
export function describeFirebaseError(error) {
  const code = error.code || 'unknown-error';
  const friendlyText = FRIENDLY_ERRORS[code] || error.message || 'Something went wrong. Please try again.';
  return friendlyText + ' (Firebase: ' + code + ')';
}
