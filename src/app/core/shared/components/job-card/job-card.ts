import { Component, computed, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Job } from '../../../models/Job';
import { AuthService } from '../../../services/auth.service';
import { JobSearchService } from '../../../services/job-search.service';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';
import { CompanyLogoPipe } from '../../pipes/company-logo.pipe';
import * as FavoriteActions from '../../../store/favorite/favorite.actions';
import * as ApplicationActions from '../../../store/application/application.actions';

@Component({
  selector: 'app-job-card',
  imports: [CommonModule, TimeAgoPipe, CompanyLogoPipe],
  templateUrl: './job-card.html',
})
export class JobCard {
  job = input.required<Job>();
  private store = inject(Store);
  private authService = inject(AuthService);
  private jobSearchService = inject(JobSearchService);
  private router = inject(Router);
  isExpanded = signal(false);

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
    this.store.dispatch(FavoriteActions.toggleFavorite({ job: this.job() }));
    setTimeout(() => this.jobSearchService.loadUserData(), 200);
  }

  toggleApply(): void {
    if (!this.authService.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    this.store.dispatch(ApplicationActions.applyToJob({ job: this.job() }));
    setTimeout(() => this.jobSearchService.loadUserData(), 200);
  }
}
