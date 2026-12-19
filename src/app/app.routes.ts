import { Routes } from '@angular/router';

import {
  EventsPage
} from './presentation/pages/events/events-page';

import {
  AboutPage
} from './presentation/pages/about/about-page';

import {
  NotFoundPage
} from './presentation/pages/not-found/not-found-page';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'events',
    pathMatch: 'full'
  },

  {
    path: 'events',
    component: EventsPage
  },

  {
    path: 'about',
    component: AboutPage
  },

  {
    path: '**',
    component: NotFoundPage
  }

];
