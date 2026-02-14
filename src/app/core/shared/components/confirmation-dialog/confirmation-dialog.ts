import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirmation-dialog.html',
})
export class ConfirmationDialog {
  title = input<string>('Confirmation');
  message = input<string>('Êtes-vous sûr de vouloir continuer ?');
  confirmText = input<string>('Confirmer');
  cancelText = input<string>('Annuler');
  confirmButtonClass = input<string>('bg-red-600 hover:bg-red-700');
  
  onConfirm = output<void>();
  onCancel = output<void>();

  confirm(): void {
    this.onConfirm.emit();
  }

  cancel(): void {
    this.onCancel.emit();
  }
}
