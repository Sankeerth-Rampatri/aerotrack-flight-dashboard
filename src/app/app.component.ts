import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { TopbarComponent } from './components/topbar/topbar.component';
import { FlightService } from './services/flight.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent],
  template: `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <div class="app-shell">
      <app-sidebar />
      <div class="app-main">
        <app-topbar />
        <main id="main-content" role="main" class="flex-grow-1" style="min-height:0">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class AppComponent {
  protected svc = inject(FlightService);
}
