import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Flight } from '../../models/flight.model';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

@Component({
  selector: 'app-flight-details',
  standalone: true,
  imports: [StatusBadgeComponent],
  template: `
    @if (!flight) {
      <div class="d-flex flex-column align-items-center justify-content-center text-center text-secondary p-4 h-100">
        <i class="bi bi-airplane" style="font-size:2rem; opacity:.4"></i>
        <p class="small mt-2 mb-0">Select a flight to view details</p>
      </div>
    } @else {
      <div class="d-flex flex-column h-100">
        <div class="px-3 py-2 border-bottom d-flex align-items-center justify-content-between">
          <div>
            <div class="text-uppercase text-secondary" style="font-size:.65rem; letter-spacing:.08em">Flight Details</div>
            <h2 class="h6 mb-0 fw-semibold">{{ flight.flightNumber }}</h2>
          </div>
          @if (showClose) {
            <button type="button" class="btn btn-sm btn-light" (click)="closed.emit()" aria-label="Close details">
              <i class="bi bi-x-lg"></i>
            </button>
          }
        </div>

        <div class="p-3 overflow-auto">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <span class="text-secondary small">{{ flight.callsign }}</span>
            <app-status-badge [status]="flight.status" />
          </div>

          <div class="Aerotrack-card p-3 mb-3" style="background:#f8fafc">
            <div class="d-flex align-items-center justify-content-between gap-3">
              <div class="text-center">
                <div class="font-display fw-bold" style="font-size:1.35rem">{{ flight.origin.code }}</div>
                <div class="text-secondary" style="font-size:.7rem">{{ flight.origin.city }}</div>
              </div>
              <div class="flex-grow-1 d-flex align-items-center gap-2 text-secondary">
                <div class="flex-grow-1" style="height:1px; background:var(--bs-border-color)"></div>
                <i class="bi bi-airplane-fill text-primary" style="transform:rotate(90deg)"></i>
                <div class="flex-grow-1" style="height:1px; background:var(--bs-border-color)"></div>
              </div>
              <div class="text-center">
                <div class="font-display fw-bold" style="font-size:1.35rem">{{ flight.destination.code }}</div>
                <div class="text-secondary" style="font-size:.7rem">{{ flight.destination.city }}</div>
              </div>
            </div>
          </div>

          @for (row of rows(); track row.label) {
            <div class="d-flex gap-3 mb-2">
              <div class="rounded d-flex align-items-center justify-content-center" style="width:32px;height:32px;background:rgba(59,130,246,.1);color:var(--bs-primary)">
                <i [class]="'bi ' + row.icon"></i>
              </div>
              <div class="flex-grow-1 min-w-0">
                <div class="text-secondary" style="font-size:.7rem">{{ row.label }}</div>
                <div class="small fw-medium text-truncate">{{ row.value }}</div>
              </div>
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class FlightDetailsComponent {
  @Input() flight: Flight | null = null;
  @Input() showClose = true;
  @Output() closed = new EventEmitter<void>();

  protected rows() {
    const f = this.flight;
    if (!f) return [];
    return [
      { label: 'Aircraft', value: f.aircraftType, icon: 'bi-airplane' },
      { label: 'Est. Departure', value: f.estimatedDeparture, icon: 'bi-clock' },
      { label: 'Est. Arrival', value: f.estimatedArrival, icon: 'bi-clock-history' },
      { label: 'Origin', value: `${f.origin.name} (${f.origin.code})`, icon: 'bi-geo-alt' },
      { label: 'Destination', value: `${f.destination.name} (${f.destination.code})`, icon: 'bi-geo-alt-fill' },
      { label: 'Altitude', value: `${f.altitude.toLocaleString()} ft`, icon: 'bi-speedometer2' },
      { label: 'Speed', value: `${f.speed} kts`, icon: 'bi-compass' },
    ];
  }
}
