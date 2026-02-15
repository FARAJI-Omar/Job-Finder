import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, switchMap } from 'rxjs';
import { Job } from '../models/Job';
import { Favorite } from '../models/Favorite';
import { Application } from '../models/Application';
import { env } from '../../../env';

interface JsonServerPaginatedResponse<T> {
  data: T[];
  pages: number;
  items: number;
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
}

export interface PaginatedResult<T> {
  data: T[];
  totalPages: number;
  totalItems: number;
}

@Injectable({ providedIn: 'root' })
export class UserDataService {
  private readonly jsonServerUrl = env.jsonServerUrl;

  private http = inject(HttpClient);

  // favorites (paginated)
  getFavorites(userId: string, page: number = 1): Observable<PaginatedResult<Favorite>> {
    const params: any = { 
      userId, 
      _page: page, 
      _per_page: 10
    };
    
    return this.http.get<JsonServerPaginatedResponse<Favorite>>(`${this.jsonServerUrl}/favorites`, {
      params
    }).pipe(
      map(response => ({
        data: response.data,
        totalPages: response.pages,
        totalItems: response.items
      }))
    );
  }

  getAllFavorites(userId: string): Observable<Favorite[]> {
    return this.http.get<Favorite[]>(`${this.jsonServerUrl}/favorites`, {
      params: { userId }
    });
  }

  addFavorite(userId: string, job: Job): Observable<Favorite> {
    return this.http.post<Favorite>(`${this.jsonServerUrl}/favorites`, this.jobToFavorite(userId, job));
  }

  removeFavorite(favoriteId: string): Observable<void> {
    return this.http.delete<void>(`${this.jsonServerUrl}/favorites/${favoriteId}`);
  }


  // applications (paginated)
  getApplications(userId: string, page: number = 1): Observable<PaginatedResult<Application>> {
    return this.http.get<JsonServerPaginatedResponse<Application>>(`${this.jsonServerUrl}/applications`, {
      params: { userId, _page: page, _per_page: 10 }
    }).pipe(
      map(response => ({
        data: response.data,
        totalPages: response.pages,
        totalItems: response.items
      }))
    );
  }

  getAllApplications(userId: string): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.jsonServerUrl}/applications`, {
      params: { userId }
    });
  }

  applyToJob(userId: string, job: Job, notes?: string): Observable<Application> {
    const application: Omit<Application, 'id'> = {
      userId,
      offerId: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
      url: job.url,
      status: 'en_attente',
      notes: notes ?? '',
      dateAdded: new Date().toISOString()
    };
    return this.http.post<Application>(`${this.jsonServerUrl}/applications`, application);
  }

  updateApplication(applicationId: string, changes: Partial<Application>): Observable<Application> {
    return this.http.patch<Application>(`${this.jsonServerUrl}/applications/${applicationId}`, changes);
  }

  deleteApplication(applicationId: string): Observable<void> {
    return this.http.delete<void>(`${this.jsonServerUrl}/applications/${applicationId}`);
  }

  // helpers to convert between Job and Favorite
  private jobToFavorite(userId: string, job: Job): Omit<Favorite, 'id'> {
    const { id: offerId, title, company, location } = job;
    return { userId, offerId, title, company, location, dateAdded: new Date().toISOString() };
  }

  private favoriteToJob(fav: Favorite): Job {
    const { offerId: id, title, company, location, dateAdded } = fav;
    return { id, title, company, location, date: dateAdded, description: '', url: '' };
  }
}
