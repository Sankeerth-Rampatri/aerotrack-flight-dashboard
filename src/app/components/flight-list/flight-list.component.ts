import { Component, inject } from '@angular/core';
import { FlightService } from '../../services/flight.service';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

@Component({
  selector: 'app-flight-list',
  standalone: true,
  imports: [StatusBadgeComponent],
  template: `
    <div class="d-flex flex-column h-100">
      <div class="d-flex align-items-center justify-content-between px-3 py-2 border-bottom">
        <h2 class="h6 mb-0 fw-semibold">Flights</h2>
        <span class="text-secondary small">{{ svc.filtered().length }}</span>
      </div>
      <ul class="flight-list list-unstyled mb-0 flex-grow-1">
        @if (svc.filtered().length === 0) {
          <li class="text-center text-secondary small p-4">No flights match filters.</li>
        }
        @for (f of svc.filtered(); track f.id) {
          <li>
            <button type="button" class="flight-item" [class.active]="f.id === svc.selectedId()" (click)="svc.select(f.id)">
              <div class="d-flex align-items-center justify-content-between gap-2">
                <div class="d-flex align-items-center gap-2 text-truncate">
                  <i class="bi bi-airplane text-primary"></i>
                  <div class="text-truncate">
                    <div class="fw-semibold small text-truncate">{{ f.flightNumber }} · <span class="text-secondary fw-normal">{{ f.callsign }}</span></div>
                    <div class="text-secondary" style="font-size:.75rem">{{ f.origin.code }} → {{ f.destination.code }}</div>
                  </div>
                </div>
                <app-status-badge [status]="f.status" />
              </div>
            </button>
          </li>
        }
      </ul>
    </div>
  `,
})
export class FlightListComponent {
  protected svc = inject(FlightService);
}
