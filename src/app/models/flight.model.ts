export type FlightStatus = 'Scheduled' | 'Active' | 'Delayed' | 'Arrived' | 'Cancelled';

export interface Airport {
  code: string; name: string; city: string; lat: number; lng: number;
}

export interface Flight {
  id: string;
  flightNumber: string;
  callsign: string;
  aircraftType: string;
  origin: Airport;
  destination: Airport;
  status: FlightStatus;
  estimatedDeparture: string;
  estimatedArrival: string;
  currentPosition: { lat: number; lng: number };
  altitude: number;
  speed: number;
  heading: number;
}
