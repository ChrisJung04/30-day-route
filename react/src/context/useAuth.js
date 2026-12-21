import { useContext } from 'react';
import { AuthContext } from './AuthContext';

// Gives any component the logged-in user and the account actions.
export function useAuth() {
  return useContext(AuthContext);
}
