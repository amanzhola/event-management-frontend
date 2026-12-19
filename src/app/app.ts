import {
  Component,
  inject
} from '@angular/core';

import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import {
  GREETING_SERVICE
} from './greeting.service';

import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatIconModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  private readonly greetingService =
    inject(GREETING_SERVICE);

  protected readonly greeting =
    this.greetingService.getGreeting();

}
