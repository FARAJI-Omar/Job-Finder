import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectFavorites, selectIsLoadingFavorites, selectFavoriteError } from '../../../store/favorite/favorite.selectors';
import * as FavoriteActions from '../../../store/favorite/favorite.actions';
import { NgxSkeletonLoaderComponent } from 'ngx-skeleton-loader';
import { CommonModule } from '@angular/common';
import { CompanyLogoPipe } from '../../../shared/pipes/company-logo.pipe';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';

@Component({
  selector: 'app-favorites',
  imports: [NgxSkeletonLoaderComponent, CommonModule, CompanyLogoPipe, TimeAgoPipe],
  templateUrl: './favorites.html',
})
export class Favorites implements OnInit {
  private store = inject(Store);
  
  favorites = this.store.selectSignal(selectFavorites);
  isLoading = this.store.selectSignal(selectIsLoadingFavorites);
  error = this.store.selectSignal(selectFavoriteError);
  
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
    this.store.dispatch(FavoriteActions.loadFavorites());
  }
  
  removeFavorite(job: any): void {
    this.store.dispatch(FavoriteActions.toggleFavorite({ job }));
  }
  
  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as 'oldest' | 'newest';
    this.sortOrder.set(value);
  }
}
