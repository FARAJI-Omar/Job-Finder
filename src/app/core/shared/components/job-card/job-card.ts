import { Component, computed, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Job } from '../../../models/Job';
import * as JobActions from '../../../store/job/job.actions';
import { AuthService } from '../../../services/auth.service';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';
import { CompanyLogoPipe } from '../../pipes/company-logo.pipe';
import { selectFavorites, selectApplications } from '../../../store/job/job.selectors';

@Component({
  selector: 'app-job-card',
  imports: [CommonModule, TimeAgoPipe, CompanyLogoPipe],
  templateUrl: './job-card.html',
})
export class JobCard {
  job = input.required<Job>();
  private store = inject(Store);
  private authService = inject(AuthService);
  private router = inject(Router);
  isExpanded = signal(false);

  private favorites = this.store.selectSignal(selectFavorites);
  private applications = this.store.selectSignal(selectApplications);

  isFavorite = computed(() => this.favorites().some(f => f.id === this.job().id));
  isApplied = computed(() => this.applications().some(a => a.offerId === this.job().id));

  toggleExpand(): void {
    this.isExpanded.set(!this.isExpanded());
  }

  toggleFavorite(): void {
    if (!this.authService.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    this.store.dispatch(JobActions.toggleFavorite({ job: this.job() }));
  }

  toggleApply(): void {
    if (!this.authService.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    this.store.dispatch(JobActions.applyToJob({ job: this.job() }));
  }
}
