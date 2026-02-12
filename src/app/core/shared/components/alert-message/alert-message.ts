import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ToastType = 'success' | 'error';

@Component({
  selector: 'app-alert-message',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert-message.html',
  styleUrl: './alert-message.css',
})
export class AlertMessage {
  message = input.required<string>();
  type = input.required<ToastType>();
  onClose = output<void>();

  close(): void {
    this.onClose.emit();
  }
}
