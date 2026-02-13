import { Component, inject, signal, effect } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from '../../../services/auth.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DeleteAccountDialog } from '../../../shared/components/delete-account-dialog/delete-account-dialog';
import { AlertMessage } from '../../../shared/components/alert-message/alert-message';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, ReactiveFormsModule, DeleteAccountDialog, AlertMessage],
  templateUrl: './profile.html',
})
export class Profile {
  private authService = inject(AuthService);
  
  user = toSignal(this.authService.currentUser$);
  successMessage = signal('');
  errorMessage = signal('');
  isLoading = signal(false);
  isDialogOpen = signal(false);
  
  firstNameControl = new FormControl('', [Validators.required]);
  lastNameControl = new FormControl('', [Validators.required]);
  emailControl = new FormControl('', [Validators.required, Validators.email]);
  passwordControl = new FormControl('');
  
  profileForm = new FormGroup({
    firstName: this.firstNameControl,
    lastName: this.lastNameControl,
    email: this.emailControl,
    password: this.passwordControl
  });
  
  constructor() {
    // Initialize form with user data when user loads
    effect(() => {
      const currentUser = this.user();
      if (currentUser) {
        this.firstNameControl.setValue(currentUser.prenom);
        this.lastNameControl.setValue(currentUser.nom);
        this.emailControl.setValue(currentUser.email);
      }
    });
  }
  
  saveChanges(): void {
    if (this.profileForm.invalid) {
      this.errorMessage.set('Veuillez remplir correctement tous les champs obligatoires.');
      return;
    }
    
    const currentUser = this.user();
    if (!currentUser?.id) return;
    
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');
    
    const updates: any = {
      prenom: this.firstNameControl.value,
      nom: this.lastNameControl.value,
      email: this.emailControl.value
    };
    
    // Only update password if it's not empty
    if (this.passwordControl.value) {
      updates.password = this.passwordControl.value;
    }
    
    this.authService.updateUser(currentUser.id, updates).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.successMessage.set('Profil mis à jour avec succès !');
        this.passwordControl.setValue('');
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('Échec de la mise à jour du profil. Veuillez réessayer.');
      }
    });
  }
  
  openDeleteDialog(): void {
    this.isDialogOpen.set(true);
  }
  
  handleDeleteConfirm(password: string): void {
    this.deleteAccount(password);
    this.isDialogOpen.set(false);
  }
  
  handleDeleteCancel(): void {
    this.isDialogOpen.set(false);
  }
  
  private deleteAccount(password: string): void {
    const currentUser = this.user();
    if (!currentUser?.id) return;
    
    this.isLoading.set(true);
    this.errorMessage.set('');
    
    this.authService.deleteAccount(currentUser.id, password).subscribe({
      next: (success) => {
        this.isLoading.set(false);
        if (!success) {
          this.errorMessage.set('Mot de passe incorrect. Veuillez réessayer.');
        }
        // on success, logout 
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('Échec de la suppression du compte. Veuillez réessayer.');
      }
    });
  }
}
