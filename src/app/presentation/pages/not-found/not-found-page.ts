import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',

  imports: [RouterLink],

  template: `
    <main>

      <h2>404</h2>

      <h3>Page not found</h3>

      <p>
        The requested page does not exist.
      </p>

      <a routerLink="/events">
        Back to events
      </a>

    </main>
  `,

  styles: `
    main {
      padding: 40px 24px;
      text-align: center;
      background-color: var(--color-surface);
      border-radius: var(--radius-large);
      box-shadow: var(--shadow-card);
    }

    h2 {
      margin: 0;
      font-size: 4rem;
      color: var(--color-primary-dark);
    }

    a {
      display: inline-block;
      padding: 12px 20px;
      color: white;
      background-color: var(--color-primary);
      border-radius: var(--radius-small);
      text-decoration: none;
    }
  `
})
export class NotFoundPage {}
