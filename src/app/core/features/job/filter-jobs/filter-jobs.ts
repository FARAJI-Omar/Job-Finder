import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JobSearchService } from '../../../services/job-search.service';

@Component({
  selector: 'app-filter-jobs',
  imports: [FormsModule],
  templateUrl: './filter-jobs.html',
})
export class FilterJobs {
  private jobSearchService = inject(JobSearchService);

  currentSort = this.jobSearchService.currentSort;

  onSortChange(event: Event) {
    const sortBy = (event.target as HTMLSelectElement).value;
    this.jobSearchService.setSort(sortBy);
  }
}
