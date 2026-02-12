import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectFavorites, selectIsLoadingFavorites, selectError } from '../../../store/job/job.selectors';
import * as JobActions from '../../../store/job/job.actions';
import { Loader } from '../../../shared/components/loader/loader';
import { CommonModule } from '@angular/common';
import { CompanyLogoPipe } from '../../../shared/pipes/company-logo.pipe';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';

@Component({
  selector: 'app-favorites',
  imports: [Loader, CommonModule, CompanyLogoPipe, TimeAgoPipe],
  templateUrl: './favorites.html',
})
export class Favorites implements OnInit {
  private store = inject(Store);
  
  favorites = this.store.selectSignal(selectFavorites);
  isLoading = this.store.selectSignal(selectIsLoadingFavorites);
  error = this.store.selectSignal(selectError);
  
  currentPage = signal(1);
  itemsPerPage = 10;
  sortOrder = signal<'oldest' | 'newest'>('newest');
  
  sortedFavorites = computed(() => {
    const favs = [...this.favorites()];
    const order = this.sortOrder();
    
    return favs.sort((a, b) => {
      const dateA = new Date(a.date || 0).getTime();
      const dateB = new Date(b.date || 0).getTime();
      
      if (order === 'newest') {
        return dateB - dateA; // Descending (newest first)
      } else {
        return dateA - dateB; // Ascending (oldest first)
      }
    });
  });
  
  paginatedFavorites = computed(() => {
    const sorted = this.sortedFavorites();
    const startIndex = (this.currentPage() - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return sorted.slice(startIndex, endIndex);
  });
  
  ngOnInit(): void {
    this.store.dispatch(JobActions.loadFavorites());
  }
  
  removeFavorite(job: any): void {
    this.store.dispatch(JobActions.toggleFavorite({ job }));
  }
  
  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as 'oldest' | 'newest';
    this.sortOrder.set(value);
  }
}
