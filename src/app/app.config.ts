import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { Greeting } from './greeting';
import { GREETING_SERVICE } from './greeting.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    {
      provide: GREETING_SERVICE,
      useClass: Greeting
    }
  ]
};
