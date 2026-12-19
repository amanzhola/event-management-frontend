import { Component } from '@angular/core';

@Component({
  selector: 'app-about-page',

  template: `
    <main>

      <h2>About application</h2>

      <p>
        Event Management is an Angular application
        for managing events.
      </p>

      <h3>Technologies</h3>

      <ul>
        <li>Angular</li>
        <li>TypeScript</li>
        <li>RxJS</li>
        <li>Signals</li>
        <li>SCSS</li>
        <li>Clean Architecture</li>
      </ul>

    </main>
  `,

  styles: `
    main {
      padding: 24px;
      background-color: var(--color-surface);
      border-radius: var(--radius-large);
      box-shadow: var(--shadow-card);
    }

    h2 {
      margin-top: 0;
      color: var(--color-primary-dark);
    }

    li {
      padding: 4px 0;
    }
  `
})
export class AboutPage {}
