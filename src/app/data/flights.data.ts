import { Airport, Flight, FlightStatus } from '../models/flight.model';

const airports: Record<string, Airport> = {
  JFK: { code: 'JFK', name: 'John F. Kennedy Intl', city: 'New York', lat: 40.6413, lng: -73.7781 },
  LAX: { code: 'LAX', name: 'Los Angeles Intl', city: 'Los Angeles', lat: 33.9416, lng: -118.4085 },
  LHR: { code: 'LHR', name: 'Heathrow', city: 'London', lat: 51.47, lng: -0.4543 },
  CDG: { code: 'CDG', name: 'Charles de Gaulle', city: 'Paris', lat: 49.0097, lng: 2.5479 },
  DXB: { code: 'DXB', name: 'Dubai Intl', city: 'Dubai', lat: 25.2532, lng: 55.3657 },
  HND: { code: 'HND', name: 'Haneda', city: 'Tokyo', lat: 35.5494, lng: 139.7798 },
  SIN: { code: 'SIN', name: 'Changi', city: 'Singapore', lat: 1.3644, lng: 103.9915 },
  FRA: { code: 'FRA', name: 'Frankfurt', city: 'Frankfurt', lat: 50.0379, lng: 8.5622 },
  AMS: { code: 'AMS', name: 'Schiphol', city: 'Amsterdam', lat: 52.3105, lng: 4.7683 },
  SYD: { code: 'SYD', name: 'Kingsford Smith', city: 'Sydney', lat: -33.9399, lng: 151.1753 },
  ORD: { code: 'ORD', name: "O'Hare", city: 'Chicago', lat: 41.9742, lng: -87.9073 },
  SFO: { code: 'SFO', name: 'San Francisco Intl', city: 'San Francisco', lat: 37.6213, lng: -122.379 },
  HKG: { code: 'HKG', name: 'Hong Kong Intl', city: 'Hong Kong', lat: 22.308, lng: 113.9185 },
  GRU: { code: 'GRU', name: 'Guarulhos', city: 'São Paulo', lat: -23.4356, lng: -46.4731 },
  YYZ: { code: 'YYZ', name: 'Pearson', city: 'Toronto', lat: 43.6777, lng: -79.6248 },
  MAD: { code: 'MAD', name: 'Barajas', city: 'Madrid', lat: 40.4983, lng: -3.5676 },
  ICN: { code: 'ICN', name: 'Incheon', city: 'Seoul', lat: 37.4602, lng: 126.4407 },
  DEL: { code: 'DEL', name: 'Indira Gandhi', city: 'Delhi', lat: 28.5562, lng: 77.1 },
};

const midpoint = (a: Airport, b: Airport, t = 0.5) => ({
  lat: a.lat + (b.lat - a.lat) * t,
  lng: a.lng + (b.lng - a.lng) * t,
});

const heading = (a: Airport, b: Airport) => {
  const dy = b.lat - a.lat;
  const dx = b.lng - a.lng;
  return (Math.atan2(dx, dy) * 180) / Math.PI;
};

interface Seed {
  flightNumber: string; callsign: string; aircraftType: string;
  from: keyof typeof airports; to: keyof typeof airports;
  status: FlightStatus; progress: number; dep: string; arr: string;
}

const seeds: Seed[] = [
  { flightNumber: 'AA101', callsign: 'AAL101', aircraftType: 'Boeing 777-300ER', from: 'JFK', to: 'LHR', status: 'Active', progress: 0.55, dep: '08:30', arr: '20:15' },
  { flightNumber: 'BA215', callsign: 'BAW215', aircraftType: 'Airbus A380', from: 'LHR', to: 'JFK', status: 'Active', progress: 0.4, dep: '10:00', arr: '13:20' },
  { flightNumber: 'EK202', callsign: 'UAE202', aircraftType: 'Airbus A380', from: 'DXB', to: 'JFK', status: 'Active', progress: 0.7, dep: '02:45', arr: '08:30' },
  { flightNumber: 'SQ22', callsign: 'SIA22', aircraftType: 'Airbus A350-900ULR', from: 'SIN', to: 'JFK', status: 'Active', progress: 0.6, dep: '23:00', arr: '06:00' },
  { flightNumber: 'AF11', callsign: 'AFR11', aircraftType: 'Boeing 777-200ER', from: 'CDG', to: 'JFK', status: 'Delayed', progress: 0.25, dep: '13:20', arr: '16:00' },
  { flightNumber: 'LH400', callsign: 'DLH400', aircraftType: 'Airbus A340-600', from: 'FRA', to: 'JFK', status: 'Active', progress: 0.5, dep: '10:30', arr: '13:10' },
  { flightNumber: 'JL5', callsign: 'JAL5', aircraftType: 'Boeing 787-9', from: 'HND', to: 'SFO', status: 'Active', progress: 0.65, dep: '21:55', arr: '14:15' },
  { flightNumber: 'QF8', callsign: 'QFA8', aircraftType: 'Boeing 787-9', from: 'SYD', to: 'DXB', status: 'Active', progress: 0.45, dep: '20:30', arr: '05:15' },
  { flightNumber: 'KE85', callsign: 'KAL85', aircraftType: 'Boeing 747-8', from: 'ICN', to: 'ORD', status: 'Active', progress: 0.35, dep: '14:50', arr: '13:30' },
  { flightNumber: 'CX846', callsign: 'CPA846', aircraftType: 'Boeing 777-300ER', from: 'HKG', to: 'JFK', status: 'Delayed', progress: 0.2, dep: '12:30', arr: '16:00' },
  { flightNumber: 'UA100', callsign: 'UAL100', aircraftType: 'Boeing 767-300', from: 'ORD', to: 'LHR', status: 'Active', progress: 0.6, dep: '20:10', arr: '10:15' },
  { flightNumber: 'DL44', callsign: 'DAL44', aircraftType: 'Airbus A330-900', from: 'JFK', to: 'AMS', status: 'Arrived', progress: 1, dep: '21:00', arr: '10:30' },
  { flightNumber: 'IB6253', callsign: 'IBE6253', aircraftType: 'Airbus A330-300', from: 'MAD', to: 'JFK', status: 'Active', progress: 0.5, dep: '12:00', arr: '14:25' },
  { flightNumber: 'AC858', callsign: 'ACA858', aircraftType: 'Boeing 777-300ER', from: 'YYZ', to: 'LHR', status: 'Active', progress: 0.55, dep: '21:30', arr: '09:45' },
  { flightNumber: 'AI101', callsign: 'AIC101', aircraftType: 'Boeing 777-300ER', from: 'DEL', to: 'JFK', status: 'Active', progress: 0.4, dep: '01:30', arr: '07:00' },
  { flightNumber: 'LA8084', callsign: 'LAN8084', aircraftType: 'Boeing 787-9', from: 'GRU', to: 'MAD', status: 'Active', progress: 0.5, dep: '19:00', arr: '11:30' },
  { flightNumber: 'UA901', callsign: 'UAL901', aircraftType: 'Boeing 777-200', from: 'SFO', to: 'FRA', status: 'Scheduled', progress: 0, dep: '17:30', arr: '13:15' },
  { flightNumber: 'EK413', callsign: 'UAE413', aircraftType: 'Airbus A380', from: 'DXB', to: 'SYD', status: 'Active', progress: 0.6, dep: '10:15', arr: '06:00' },
  { flightNumber: 'BA286', callsign: 'BAW286', aircraftType: 'Boeing 787-9', from: 'LHR', to: 'SFO', status: 'Arrived', progress: 1, dep: '11:15', arr: '14:30' },
  { flightNumber: 'NH7', callsign: 'ANA7', aircraftType: 'Boeing 777-300ER', from: 'HND', to: 'ORD', status: 'Delayed', progress: 0.3, dep: '10:55', arr: '08:30' },
];

export const flights: Flight[] = seeds.map((s, i) => {
  const from = airports[s.from];
  const to = airports[s.to];
  return {
    id: `f-${i + 1}`,
    flightNumber: s.flightNumber,
    callsign: s.callsign,
    aircraftType: s.aircraftType,
    origin: from,
    destination: to,
    status: s.status,
    estimatedDeparture: s.dep,
    estimatedArrival: s.arr,
    currentPosition: midpoint(from, to, s.progress),
    altitude: 32000 + Math.round(Math.random() * 6000),
    speed: 480 + Math.round(Math.random() * 80),
    heading: heading(from, to),
  };
});

export const allAirports = Array.from(
  new Set(flights.flatMap((f) => [f.origin.code, f.destination.code])),
).sort();
