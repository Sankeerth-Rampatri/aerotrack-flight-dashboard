import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FlightService } from '../../services/flight.service';

interface NavItem { path: string; label: string; icon: string; exact?: boolean; }

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="sidebar-backdrop" [class.show]="svc.sidebarOpen()" (click)="svc.closeSidebar()" aria-hidden="true"></div>

    <aside id="primary-sidebar" class="app-sidebar" [class.open]="svc.sidebarOpen()" aria-label="Primary">
      <div class="d-flex align-items-center justify-content-between px-3" style="height:56px; border-bottom:1px solid var(--bs-border-color)">
        <a routerLink="/" class="d-flex align-items-center gap-2 text-decoration-none text-body" aria-label="Aerotrack home" (click)="svc.closeSidebar()">
          <span class="d-inline-flex align-items-center justify-content-center rounded bg-primary text-white" style="width:32px; height:32px"><i class="bi bi-airplane-fill"></i></span>
          <span>
            <span class="d-block font-display fw-semibold" style="font-size:.95rem">Aerotrack</span>
            <span class="d-block text-uppercase text-secondary" style="font-size:.65rem; letter-spacing:.08em">Ops Console</span>
          </span>
        </a>
        <button type="button" class="btn btn-sm btn-light d-md-none" (click)="svc.closeSidebar()" aria-label="Close navigation">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <nav aria-label="Main" class="p-2 sidebar-main-nav">
        <ul class="nav flex-column gap-1 list-unstyled mb-0">
          @for (item of primary; track item.path) {
            <li class="nav-item">
              <a class="nav-link" [routerLink]="item.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: !!item.exact }" (click)="svc.closeSidebar()">
                <i [class]="'bi ' + item.icon"></i><span>{{ item.label }}</span>
              </a>
            </li>
          }
        </ul>
      </nav>

      <nav aria-label="Secondary" class="p-2  sidebar-footer-nav" style="border-top:1px solid var(--bs-border-color)">
        <ul class="nav flex-column gap-1 list-unstyled mb-0">
          @for (item of secondary; track item.path) {
            <li class="nav-item">
              <a class="nav-link" [routerLink]="item.path" routerLinkActive="active" (click)="svc.closeSidebar()">
                <i [class]="'bi ' + item.icon"></i><span>{{ item.label }}</span>
              </a>
            </li>
          }
        </ul>
      </nav>
    </aside>
  `,
})
export class SidebarComponent {
  protected svc = inject(FlightService);
  protected primary: NavItem[] = [
    { path: '/', label: 'Overview', icon: 'bi-grid-1x2', exact: true },
    { path: '/flights', label: 'Flights', icon: 'bi-airplane' },
    { path: '/routes', label: 'Routes', icon: 'bi-signpost-split' },
    { path: '/airports', label: 'Airports', icon: 'bi-buildings' },
    { path: '/alerts', label: 'Alerts', icon: 'bi-bell' },
  ];
  protected secondary: NavItem[] = [
    { path: '/support', label: 'Support', icon: 'bi-life-preserver' },
    { path: '/settings', label: 'Settings', icon: 'bi-gear' },
  ];
}
