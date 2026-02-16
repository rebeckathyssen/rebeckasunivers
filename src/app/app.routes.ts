import { Routes } from '@angular/router';
import { LandingComponent } from './landing/landing';
import { KropsterapiComponent } from './pages/kropsterapi/kropsterapi';
import { OnlineForlobComponent } from './pages/online-forlob/online-forlob';
import { DetKreativeHjorneComponent } from './pages/det-kreative-hjorne/det-kreative-hjorne';
import { MinHistorieComponent } from './pages/min-historie/min-historie';
import { KontaktComponent } from './pages/kontakt/kontakt';
import { MalebogerComponent } from './pages/kreative/maleboger/maleboger';
import { MineSkrivComponent } from './pages/kreative/mine-skriv/mine-skriv';
import { MineAppsComponent } from './pages/kreative/mine-apps/mine-apps';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'kropsterapi', component: KropsterapiComponent },
  { path: 'digitale-produkter', component: OnlineForlobComponent },
  { path: 'online-forlob', redirectTo: 'digitale-produkter', pathMatch: 'full' },
  { path: 'det-kreative-hjorne', component: DetKreativeHjorneComponent },
  { path: 'det-kreative-hjorne/maleboger', component: MalebogerComponent },
  { path: 'det-kreative-hjorne/mine-skriv', component: MineSkrivComponent },
  { path: 'det-kreative-hjorne/mine-apps', component: MineAppsComponent },
  { path: 'min-historie', component: MinHistorieComponent },
  { path: 'kontakt', component: KontaktComponent },
  { path: '**', redirectTo: '' }
];
