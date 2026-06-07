import { Component, inject } from '@angular/core';
import { FlightService } from '../../services/flight.service';
import { KpiCardsComponent } from '../../components/kpi-cards/kpi-cards.component';
import { FiltersComponent } from '../../components/filters/filters.component';
import { FlightMapComponent } from '../../components/flight-map/flight-map.component';
import { FlightListComponent } from '../../components/flight-list/flight-list.component';
import { FlightDetailsComponent } from '../../components/flight-details/flight-details.component';

@Component({
  selector: 'app-overview-page',
  standalone: true,
  imports: [KpiCardsComponent, FiltersComponent, FlightMapComponent, FlightListComponent, FlightDetailsComponent],
  template: `
    <div class="overview-grid">
      <div class="d-flex flex-column gap-3">
          <section class="kpis d-flex flex-column gap-3">
          <app-kpi-cards />
          <div class="Aerotrack-card p-3"><app-filters /></div>
        </section>

        <section class="map-area Aerotrack-card overflow-hidden" aria-label="Flight map">
          <app-flight-map />
        </section>
      </div>

      <aside class="flight-area Aerotrack-card overflow-hidden" id="secondary-sidebar" aria-label="Flights">
        <!-- Desktop: split list + details -->
        <div class="d-none d-xl-flex flex-column h-100">
          <div style="flex:1 1 50%; min-height:0; border-bottom:1px solid var(--bs-border-color)">
            <app-flight-list />
          </div>
          <div style="flex:1 1 50%; min-height:0;">
            <app-flight-details [flight]="svc.selected()" (closed)="svc.select(null)" />
          </div>
        </div>

        <!-- Tablet/Mobile: list OR details -->
        <div class="d-flex d-xl-none flex-column h-100">
          @if (svc.selected()) {
            <div class="px-3 py-2 border-bottom">
              <button type="button" class="btn btn-sm btn-light" (click)="svc.select(null)">
                <i class="bi bi-arrow-left"></i> Back to list
              </button>
            </div>
            <div class="flex-grow-1" style="min-height:0">
              <app-flight-details [flight]="svc.selected()" [showClose]="false" />
            </div>
          } @else {
            <app-flight-list />
          }
        </div>
      </aside>
    </div>
  `,
})
export class OverviewPage {
  protected svc = inject(FlightService);
}
