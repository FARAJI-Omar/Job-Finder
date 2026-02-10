import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job-card',
  imports: [CommonModule],
  templateUrl: './job-card.html',
})
export class JobCard {
  isFavorite = false;
  isApplied = false;

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
  }

  toggleApply() {
    this.isApplied = !this.isApplied;
  }
}
