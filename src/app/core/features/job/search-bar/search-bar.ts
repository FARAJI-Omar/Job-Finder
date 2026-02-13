import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Store } from '@ngrx/store';
import * as JobActions from '../../../store/job/job.actions';

@Component({
  selector: 'app-search-bar',
  imports: [ReactiveFormsModule],
  templateUrl: './search-bar.html',
})
export class SearchBar {
  private store = inject(Store);

  searchKeywordControl = new FormControl('');
  locationControl = new FormControl('');

  onSearch() {
    const keyword = this.searchKeywordControl.value ?? '';
    const location = this.locationControl.value ?? '';
    this.store.dispatch(JobActions.loadJobs({ keyword, location }));
  }

}
