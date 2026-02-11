import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { FormsModule } from '@angular/forms';
import * as JobActions from '../../../store/job/job.actions';
import { selectCurrentSort } from '../../../store/job/job.selectors';

@Component({
  selector: 'app-filter-jobs',
  imports: [FormsModule],
  templateUrl: './filter-jobs.html',
})
export class FilterJobs {
  private store = inject(Store);

  currentSort = this.store.selectSignal(selectCurrentSort);

  onSortChange(event: Event) {
    const sortBy = (event.target as HTMLSelectElement).value;
    this.store.dispatch(JobActions.setSort({ sortBy }));
    this.store.dispatch(JobActions.loadJobs({ sortBy }));
  }
}
