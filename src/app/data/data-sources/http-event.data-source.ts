import { Injectable, inject } from '@angular/core';

import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import { firstValueFrom } from 'rxjs';

import type { EventDataSource } from './event.data-source';

import type {
  EventDto,
  CreateEventDto,
  UpdateEventDto
} from '../dto/event.dto';

@Injectable()
export class HttpEventDataSource implements EventDataSource {

  private readonly http = inject(HttpClient);

  private readonly baseUrl = '/api/events';

  getAll(): Promise<EventDto[]> {
    return firstValueFrom(
      this.http.get<EventDto[]>(this.baseUrl)
    );
  }

  async getById(id: number): Promise<EventDto | null> {
    try {
      return await firstValueFrom(
        this.http.get<EventDto>(`${this.baseUrl}/${id}`)
      );
    } catch (error) {
      if (
        error instanceof HttpErrorResponse &&
        error.status === 404
      ) {
        return null;
      }

      throw error;
    }
  }

  create(event: CreateEventDto): Promise<EventDto> {
    return firstValueFrom(
      this.http.post<EventDto>(this.baseUrl, event)
    );
  }

  async update(
    id: number,
    event: UpdateEventDto
  ): Promise<void> {
    await firstValueFrom(
      this.http.put<EventDto>(
        `${this.baseUrl}/${id}`,
        event
      )
    );
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(
      this.http.delete<void>(`${this.baseUrl}/${id}`)
    );
  }
}
