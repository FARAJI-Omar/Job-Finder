import { Component, inject, signal, output } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-delete-account-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './delete-account-dialog.html',
})
export class DeleteAccountDialog {
  
  passwordControl = new FormControl('', [Validators.required]);
  errorMessage = signal('');
  
  onConfirm = output<string>();
  onCancel = output<void>();

  confirmDelete(): void {
    if (this.passwordControl.invalid) {
      this.errorMessage.set('Please enter your password');
      return;
    }
    const password = this.passwordControl.value || '';
    this.onConfirm.emit(password);
    this.passwordControl.reset();
    this.errorMessage.set('');
  }

  cancel(): void {
    this.onCancel.emit();
    this.passwordControl.reset();
    this.errorMessage.set('');
  }
}
