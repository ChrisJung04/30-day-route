import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

// Firestore collection with one entry per trip type (party, ski, nature,
// culture). Each entry holds that trip type's regions and their routes.
const TRIP_TYPES_PATH = 'tripTypes';

// Reads every trip type from Firestore.
// Returns a Promise for the array of trip types, sorted by their saved order.
export function fetchTripTypes() {
  return getDocs(collection(db, TRIP_TYPES_PATH)).then((snapshot) => {
    if (snapshot.empty) {
      const error = new Error('No route data was found in the database.');
      error.code = 'no-data';
      throw error;
    }
    const tripTypes = snapshot.docs.map((tripDoc) => tripDoc.data());
    return tripTypes.sort((first, second) => first.order - second.order);
  });
}

// Adds up the nights for every stop on a route.
// stops: array of { nights: number }. Returns the total.
export function countNights(stops) {
  return stops.reduce((total, stop) => total + stop.nights, 0);
}
