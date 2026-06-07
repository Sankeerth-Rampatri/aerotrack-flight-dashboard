import { Component, inject } from '@angular/core';
import { FlightService } from '../../services/flight.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  template: `
    <header class="app-topbar justify-content-between" role="banner">
      <div class="d-flex gap-2 justify-content-start">
        <button type="button" class="btn btn-sm btn-light d-md-none" aria-label="Open navigation"
            aria-controls="primary-sidebar" [attr.aria-expanded]="svc.sidebarOpen()" (click)="svc.toggleSidebar()">
          <i class="bi bi-list"></i>
        </button>

        <div class="d-flex align-items-center gap-2 text-secondary small">
          <span class="d-inline-block rounded-circle bg-success" style="width:8px; height:8px"></span>
          Live feed
        </div>
      </div>

      <div class="d-flex gap-2 justify-content-end">
        <form class="ms-auto d-none d-sm-flex" role="search" (submit)="$event.preventDefault()">
          <div class="input-group input-group-sm">
            <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
            <input type="search" class="form-control" placeholder="Search callsign, route…" aria-label="Search" />
          </div>
        </form>

        <button type="button" class="btn btn-sm btn-light position-relative" aria-label="Notifications">
          <i class="bi bi-bell"></i>
          <span class="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
        </button>

        <div class="d-flex align-items-center gap-2">
          <span class="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white fw-semibold" style="width:32px;height:32px;font-size:.8rem">OP</span>
        </div>
      </div>
    </header>
  `,
})
export class TopbarComponent {
  protected svc = inject(FlightService);
}
