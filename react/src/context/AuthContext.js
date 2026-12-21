import { createContext } from 'react';

// Shared login state for the whole app. AuthProvider fills in the value.
export const AuthContext = createContext(null);
