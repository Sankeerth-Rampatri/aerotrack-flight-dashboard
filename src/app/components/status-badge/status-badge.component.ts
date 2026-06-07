import { Component, Input } from '@angular/core';
import { FlightStatus } from '../../models/flight.model';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `<span class="badge-status" [class]="'badge-status badge-' + status">{{ status }}</span>`,
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: FlightStatus;
}
