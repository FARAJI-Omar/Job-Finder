import { computed, inject, Injectable, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { JobApiService } from './job-api.service';
import { Job } from '../models/Job';
import { selectFavorites } from '../store/favorite/favorite.selectors';
import { selectApplications } from '../store/application/application.selectors';

@Injectable({ providedIn: 'root' })
export class JobSearchService {
  private jobApiService = inject(JobApiService);
  private store = inject(Store);

  searchResults = signal<Job[]>([]);
  isLoading = signal(false);
  currentSort = signal('newest');
  error = signal<string | null>(null);

  // last search params (to re-trigger on sort change)
  private lastKeyword = '';
  private lastLocation = '';

  // bridge NgRx selectors to signals
  private favorites = toSignal(this.store.select(selectFavorites), {
    initialValue: [],
  });
  private applications = toSignal(this.store.select(selectApplications), {
    initialValue: [],
  });

  // computed signal that add isFavorite/isApplied to search results 
  mappedSearchResults = computed(() => {
    const results = this.searchResults();
    const favs = this.favorites();
    const apps = this.applications();

    return results.map((job) => ({
      ...job,
      isFavorite: favs.some((f) => f.id === job.id),
      isApplied: apps.some((a) => a.offerId === job.id),
    }));
  });

  searchJobs(keyword: string = '', location: string = ''): void {
    this.lastKeyword = keyword;
    this.lastLocation = location;
    this.isLoading.set(true);
    this.error.set(null);

    this.jobApiService
      .getJobs(keyword, location, this.currentSort())
      .subscribe({
        next: (jobs) => {
          this.searchResults.set(jobs);
          this.isLoading.set(false);
        },
        error: (err) => {
          this.error.set(err.message || 'Failed to fetch jobs');
          this.isLoading.set(false);
        },
      });
  }

  setSort(sortBy: string): void {
    this.currentSort.set(sortBy);
    this.searchJobs(this.lastKeyword, this.lastLocation);
  }
}
