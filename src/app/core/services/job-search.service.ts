import { computed, inject, Injectable, signal } from '@angular/core';
import { JobApiService } from './job-api.service';
import { UserDataService } from './user-data.service';
import { AuthService } from './auth.service';
import { Job } from '../models/Job';
import { Application } from '../models/Application';

const ITEMS_PER_PAGE = 10;

@Injectable({ providedIn: 'root' })
export class JobSearchService {
  private jobApiService = inject(JobApiService);
  private userDataService = inject(UserDataService);
  private authService = inject(AuthService);

  searchResults = signal<Job[]>([]);
  isLoading = signal(false);
  currentSort = signal('newest');
  error = signal<string | null>(null);
  currentPage = signal(1);
  totalPages = signal(0);

  // last search params (to re-trigger on sort change)
  private lastKeyword = '';
  private lastLocation = '';

  private allFavoriteIds = signal<Set<string>>(new Set());
  private allApplicationOfferIds = signal<Set<string>>(new Set());

  // computed signal that add isFavorite/isApplied to search results 
  mappedSearchResults = computed(() => {
    const results = this.searchResults();
    const favIds = this.allFavoriteIds();
    const appIds = this.allApplicationOfferIds();

    return results.map((job) => ({
      ...job,
      isFavorite: favIds.has(job.id),
      isApplied: appIds.has(job.id),
    }));
  });

  loadUserData(): void {
    const userId = this.authService.getUserId();
    if (!userId) return;

    this.userDataService.getAllFavorites(userId).subscribe({
      next: (favorites) => {
        this.allFavoriteIds.set(new Set(favorites.map(f => f.offerId)));
      },
    });

    this.userDataService.getAllApplications(userId).subscribe({
      next: (applications) => {
        this.allApplicationOfferIds.set(new Set(applications.map(a => a.offerId)));
      },
    });
  }

  searchJobs(keyword: string = '', location: string = '', page: number = 1): void {
    this.lastKeyword = keyword;
    this.lastLocation = location;
    this.isLoading.set(true);
    this.error.set(null);

    this.jobApiService
      .getJobs(keyword, location, this.currentSort(), page)
      .subscribe({
        next: ({ jobs, totalResults }) => {
          this.searchResults.set(jobs);
          this.totalPages.set(Math.ceil(totalResults / ITEMS_PER_PAGE));
          this.currentPage.set(page);
          this.isLoading.set(false);
        },
        error: (err) => {
          this.error.set(err.message || 'Failed to fetch jobs');
          this.isLoading.set(false);
        },
      });
  }

  goToPage(page: number): void {
    this.searchJobs(this.lastKeyword, this.lastLocation, page);
  }

  setSort(sortBy: string): void {
    this.currentSort.set(sortBy);
    this.searchJobs(this.lastKeyword, this.lastLocation, 1);
  }
}
