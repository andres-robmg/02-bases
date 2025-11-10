import { Routes } from '@angular/router';
import { CounterComponent } from './pages/counter/counter.component';
import { Hero } from './pages/hero/hero';
import { DragonballPage } from './dragonball/dragonball-page/dragonball-page';
import { DragonballSuperPage } from './dragonball/dragonball-super-page/dragonball-super-page';

export const routes: Routes = [
  {
    path: '',
    component: CounterComponent,
  },

  {
    path: 'hero',
    component: Hero,
  },
  {
    path: 'dragonball',
    component: DragonballPage,
  },
  {
    path: 'dragonball-super',
    component: DragonballSuperPage,
  },
];
