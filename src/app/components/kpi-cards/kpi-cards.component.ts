import { Component, computed, inject } from '@angular/core';
import { FlightService } from '../../services/flight.service';

@Component({
  selector: 'app-kpi-cards',
  standalone: true,
  template: `
    <div class="row g-3">
      @for (k of items(); track k.label) {
        <div class="col-6 col-lg-3">
          <div class="Aerotrack-card p-3 h-100" [style.border]="k.bg + '2px solid'">
            <div class="d-flex flex-column gap-2">
              <div class="text-uppercase text-secondary" style="font-size:.7rem; letter-spacing:.08em">{{ k.label }}</div>
              <div class="d-flex justify-content-between">
                <div class="font-display fw-semibold mt-1" style="font-size:1.5rem">{{ k.value }}</div>
                <div class="kpi-icon" [style.background]="k.bg" [style.color]="k.color">
                <i [class]="'bi ' + k.icon"></i>
              </div>
              </div>
              
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class KpiCardsComponent {
  private svc = inject(FlightService);
  protected items = computed(() => {
    const f = this.svc.filtered();
    const count = (s: string) => f.filter((x) => x.status === s).length;
    return [
      { label: 'Total Flights', value: f.length, icon: 'bi-airplane', color: '#0ea5e9', bg: 'rgba(14, 165, 233, 0.15)' },
      { label: 'Active', value: count('Active'), icon: 'bi-activity', color: '#16a34a', bg: 'rgba(22,163,74,0.15)' },
      { label: 'Delayed', value: count('Delayed'), icon: 'bi-exclamation-triangle', color: '#d97706', bg: 'rgba(217,119,6,0.15)' },
      { label: 'Arrived', value: count('Arrived'), icon: 'bi-check-circle', color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
    ];
  });
}
