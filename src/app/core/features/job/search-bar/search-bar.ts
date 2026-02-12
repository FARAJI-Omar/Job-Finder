import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { JobSearchService } from '../../../services/job-search.service';

@Component({
  selector: 'app-search-bar',
  imports: [ReactiveFormsModule],
  templateUrl: './search-bar.html',
})
export class SearchBar {
  private jobSearchService = inject(JobSearchService);

  searchKeywordControl = new FormControl('');
  locationControl = new FormControl('');

  onSearch() {
    const keyword = this.searchKeywordControl.value ?? '';
    const location = this.locationControl.value ?? '';
    this.jobSearchService.searchJobs(keyword, location);
  }
}
