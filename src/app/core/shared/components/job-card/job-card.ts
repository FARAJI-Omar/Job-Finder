import { Component, computed, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Job } from '../../../models/Job';
import { AuthService } from '../../../services/auth.service';
import { UserDataService } from '../../../services/user-data.service';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';
import { CompanyLogoPipe } from '../../pipes/company-logo.pipe';
import * as FavoriteActions from '../../../store/favorite/favorite.actions';
import * as ApplicationActions from '../../../store/application/application.actions';
import { selectFavoriteError } from '../../../store/favorite/favorite.selectors';
import { selectApplicationError } from '../../../store/application/application.selectors';

@Component({
  selector: 'app-job-card',
  imports: [CommonModule, TimeAgoPipe, CompanyLogoPipe],
  templateUrl: './job-card.html',
})
export class JobCard {
  job = input.required<Job>();
  private store = inject(Store);
  private authService = inject(AuthService);
  private userDataService = inject(UserDataService);
  private router = inject(Router);
  isExpanded = signal(false);
  error = this.store.selectSignal(selectFavoriteError) || this.store.selectSignal(selectApplicationError);

  isFavorite = computed(() => this.job().isFavorite ?? false);
  isApplied = computed(() => this.job().isApplied ?? false);

  toggleExpand(): void {
    this.isExpanded.set(!this.isExpanded());
  }

  toggleFavorite(): void {
    if (!this.authService.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    
    if (this.isFavorite()) {
      const userId = this.authService.currentUser.id;
      this.userDataService.getAllFavorites(userId!).subscribe(favs => {
        const fav = favs.find(f => f.offerId === this.job().id);
        if (fav?.id) {
          this.store.dispatch(FavoriteActions.removeFavorite({ favoriteId: fav.id }));
        }
      });
    } else {
      this.store.dispatch(FavoriteActions.addFavorite({ job: this.job() }));
    }
  }

  toggleApply(): void {
    if (!this.authService.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    this.store.dispatch(ApplicationActions.applyToJob({ job: this.job() }));
  }
}
