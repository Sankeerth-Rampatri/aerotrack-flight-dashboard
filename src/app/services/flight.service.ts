import { Injectable, computed, signal } from '@angular/core';
import { Flight, FlightStatus } from '../models/flight.model';
import { allAirports, flights as seedFlights } from '../data/flights.data';

export interface Filters {
  search: string;
  status: FlightStatus | 'All';
  origin: string;
  destination: string;
}

@Injectable({ providedIn: 'root' })
export class FlightService {
  readonly airports = allAirports;
  readonly all = signal<Flight[]>(seedFlights);

  readonly filters = signal<Filters>({ search: '', status: 'All', origin: 'All', destination: 'All' });
  readonly selectedId = signal<string | null>(null);
  readonly sidebarOpen = signal<boolean>(false);

  readonly filtered = computed<Flight[]>(() => {
    const f = this.filters();
    const q = f.search.trim().toLowerCase();
    return this.all().filter((flight) => {
      if (q && !flight.callsign.toLowerCase().includes(q) && !flight.flightNumber.toLowerCase().includes(q)) return false;
      if (f.status !== 'All' && flight.status !== f.status) return false;
      if (f.origin !== 'All' && flight.origin.code !== f.origin) return false;
      if (f.destination !== 'All' && flight.destination.code !== f.destination) return false;
      return true;
    });
  });

  readonly selected = computed<Flight | null>(() => {
    const id = this.selectedId();
    return id ? this.all().find((f) => f.id === id) ?? null : null;
  });

  setFilters(patch: Partial<Filters>) { this.filters.update((f) => ({ ...f, ...patch })); }
  select(id: string | null) { this.selectedId.set(id); }
  toggleSidebar() { this.sidebarOpen.update((v) => !v); }
  closeSidebar() { this.sidebarOpen.set(false); }
}
