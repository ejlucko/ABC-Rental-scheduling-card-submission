import { Component } from '@angular/core';
import { ScheduleCardComponent } from './schedule-card/schedule-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ScheduleCardComponent],
  template: `
    <a class="skip-link" href="#sched-heading">Skip to scheduling</a>
    <main class="page">
      <header class="brand">ABC RENTAL</header>
      <h1 class="title">Schedule Your Apartment Tour</h1>
      <app-schedule-card></app-schedule-card>
    </main>
  `,
  styles: [`
    .skip-link { position: absolute; left: -9999px; top: auto; width: 1px; height: 1px; overflow: hidden; }
    .skip-link:focus { left: 1rem; top: 1rem; width: auto; height: auto; padding: .5rem .75rem; background: #0f172a; color: #fff; border-radius: 8px; z-index: 1000; }

    .page {
      min-height: 100dvh;
      padding: 2rem clamp(1rem, 4vw, 3rem);
      background: radial-gradient(1200px 600px at 80% 10%, #e8f5ff 0%, #f2f7fb 40%, #f6fbff 100%);
    }
    .brand { color: #1a73e8; font-weight: 800; letter-spacing: .08em; }
    .title { margin: 1rem 0 1.5rem; font-weight: 800; }
  `],
})
export class AppComponent {}
