
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

import { Greeting } from './greeting';

import { GREETING_SERVICE } from './greeting.service';

import { EVENT_PROVIDERS } from './core/di/event.providers';

import {
  EVENT_DATA_SOURCE
} from './core/di/event.tokens';

import {
  LocalStorageEventDataSource
} from './data/data-sources/local-storage-event.data-source';

export const appConfig: ApplicationConfig = {

  providers: [

    provideBrowserGlobalErrorListeners(),

    provideRouter(routes),

    {
      provide: GREETING_SERVICE,
      useClass: Greeting
    },

    ...EVENT_PROVIDERS,

    {
      provide: EVENT_DATA_SOURCE,
      useFactory: () =>
      new LocalStorageEventDataSource(localStorage)
    }

  ]

};
