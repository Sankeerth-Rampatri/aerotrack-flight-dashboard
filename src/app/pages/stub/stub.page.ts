import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-stub-page',
  standalone: true,
  template: `
    <article class="p-4 p-md-5">
      <header>
        <h1 class="font-display fw-semibold mb-2">{{ title }}</h1>
        <p class="text-secondary">{{ description }}</p>
      </header>
      <section aria-label="Coming soon" class="mt-4 p-5 text-center Aerotrack-card" >
        <i class="bi bi-cone-striped text-secondary" style="font-size:2rem"></i>
        <h2 class="h6 mt-3 fw-medium">Coming soon</h2>
        <p class="small text-secondary mb-0">This section is part of the navigation IA and will be implemented next.</p>
      </section>
    </article>
  `,
})
export class StubPage {
  private route = inject(ActivatedRoute);
  protected title: string = this.route.snapshot.data['title'] ?? 'Page';
  protected description: string = this.route.snapshot.data['description'] ?? '';
}
