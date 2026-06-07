import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FlightService } from '../../services/flight.service';
import { FlightStatus } from '../../models/flight.model';

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form class="row g-2" (submit)="$event.preventDefault()">
      <div class="col-12 col-md-6 col-lg-3">
        <label class="form-label small text-secondary mb-1" for="f-search">Search Callsign</label>
        <div class="input-group input-group-sm">
          <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
          <input id="f-search" class="form-control" placeholder="e.g. BAW215"
                 [ngModel]="svc.filters().search" (ngModelChange)="svc.setFilters({ search: $event })" name="search" />
        </div>
      </div>
      <div class="col-6 col-md-3 col-lg-3">
        <label class="form-label small text-secondary mb-1" for="f-status">Status</label>
        <select id="f-status" class="form-select form-select-sm"
                [ngModel]="svc.filters().status" (ngModelChange)="svc.setFilters({ status: $event })" name="status">
          @for (s of statuses; track s) { <option [value]="s">{{ s }}</option> }
        </select>
      </div>
      <div class="col-6 col-md-3 col-lg-3">
        <label class="form-label small text-secondary mb-1" for="f-origin">Origin</label>
        <select id="f-origin" class="form-select form-select-sm"
                [ngModel]="svc.filters().origin" (ngModelChange)="svc.setFilters({ origin: $event })" name="origin">
          <option value="All">All</option>
          @for (a of svc.airports; track a) { <option [value]="a">{{ a }}</option> }
        </select>
      </div>
      <div class="col-12 col-md-12 col-lg-3">
        <label class="form-label small text-secondary mb-1" for="f-dest">Destination</label>
        <select id="f-dest" class="form-select form-select-sm"
                [ngModel]="svc.filters().destination" (ngModelChange)="svc.setFilters({ destination: $event })" name="destination">
          <option value="All">All</option>
          @for (a of svc.airports; track a) { <option [value]="a">{{ a }}</option> }
        </select>
      </div>
    </form>
  `,
})
export class FiltersComponent {
  protected svc = inject(FlightService);
  protected statuses: (FlightStatus | 'All')[] = ['All', 'Scheduled', 'Active', 'Delayed', 'Arrived', 'Cancelled'];
}
