import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from '../../../services/auth.service';
import { ThemeService } from '../../../services/theme.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
})
export class Navbar {
  private authService = inject(AuthService);
  private themeService = inject(ThemeService);

  currentUser = toSignal(this.authService.currentUser$, { initialValue: this.authService.currentUser });

  isDark = toSignal(this.themeService.isDark$, { initialValue: this.themeService.isDark });

  isMenuOpen = false;
  isUserMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleUserMenu() {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  logout() {
    this.isUserMenuOpen = false;
    this.authService.logout();
  }

  toggleTheme() {
    this.themeService.toggle();
  }
}
