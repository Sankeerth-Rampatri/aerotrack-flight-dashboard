import { Routes } from '@angular/router';
import { OverviewPage } from './pages/overview/overview.page';
import { StubPage } from './pages/stub/stub.page';
import { Title } from '@angular/platform-browser';

export const routes: Routes = [
  { path: '', component: OverviewPage, title: 'Overview · Aerotrack' },
  { path: 'flights', component: StubPage, data: { title: 'Flights', description: 'Browse and manage active flights.' }, title: 'Flights · Aerotrack' },
  { path: 'routes', component: StubPage, data: { title: 'Routes', description: 'Inspect route corridors and traffic.' }, title: 'Routes · Aerotrack' },
  { path: 'airports', component: StubPage, data: { title: 'Airports', description: 'Airport directory and status.' }, title: 'Airports · Aerotrack' },
  { path: 'alerts', component: StubPage, data: { title: 'Alerts', description: 'Operational alerts and incidents.' }, title: 'Alerts · Aerotrack' },
  { path: 'support', component: StubPage, data: { title: 'Support', description: 'Reach the operations support desk.' }, title: 'Support · Aerotrack' },
  { path: 'settings', component: StubPage, data: { title: 'Settings', description: 'Configure your workspace.' }, title: 'Settings · Aerotrack' },
  { path: '**', component: StubPage, data: { title: '404 Page', description: 'Page Not Found' }, title: '404 Page · Aerotrack' },
];
