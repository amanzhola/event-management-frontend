import { Component, inject } from '@angular/core';

import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { EventStore } from '../../stores/event.store';
import { EventCard } from '../../components/event-card/event-card';

function nonBlankValidator(
  control: AbstractControl
): ValidationErrors | null {

  return String(control.value ?? '').trim().length > 0
    ? null
    : { required: true };
}

function eventDatesValidator(
  control: AbstractControl
): ValidationErrors | null {

  const start = control.get('startAt')?.value;
  const end = control.get('endAt')?.value;

  if (!start || !end) {
    return null;
  }

  const startTime = new Date(start).getTime();
  const endTime = new Date(end).getTime();

  if (
    Number.isNaN(startTime) ||
    Number.isNaN(endTime)
  ) {
    return { invalidDates: true };
  }

  return endTime > startTime
    ? null
    : { invalidDateRange: true };
}

@Component({
  selector: 'app-events-page',

  imports: [
    EventCard,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule
  ],

  templateUrl: './events-page.html',
  styleUrl: './events-page.scss'
})
export class EventsPage {

  private readonly eventStore = inject(EventStore);

  protected readonly eventCount =
    this.eventStore.eventCount;

  protected readonly filteredEventCount =
    this.eventStore.filteredEventCount;

  protected readonly filteredEvents =
    this.eventStore.filteredEvents;

  protected readonly loading =
    this.eventStore.loading;

  protected readonly error =
    this.eventStore.error;

  protected readonly searchQuery =
    this.eventStore.searchQuery;

  protected readonly eventForm = new FormGroup({

    title: new FormControl('', {
      nonNullable: true,
      validators: [nonBlankValidator]
    }),

    description: new FormControl('', {
      nonNullable: true
    }),

    startAt: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    endAt: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })

  }, {
    validators: [eventDatesValidator]
  });

  protected setSearchQuery(query: string): void {
    this.eventStore.setSearchQuery(query);
  }

  protected loadEvents(): Promise<void> {
    return this.eventStore.loadEvents();
  }

  protected async createEvent(): Promise<void> {

    if (this.loading()) {
      return;
    }

    if (this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      return;
    }

    const value = this.eventForm.getRawValue();

    await this.eventStore.createEvent({

      title: value.title.trim(),

      description: value.description.trim() || null,

      startAt: new Date(value.startAt),

      endAt: new Date(value.endAt)

    });

    if (this.error() === null) {
      this.resetForm();
    }
  }

  protected resetForm(): void {
    this.eventForm.reset();
  }

  protected deleteEvent(id: number): Promise<void> {
    return this.eventStore.deleteEvent(id);
  }
}
