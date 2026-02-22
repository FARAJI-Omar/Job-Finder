import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly STORAGE_KEY = 'theme';

  private darkSubject = new BehaviorSubject<boolean>(this.loadInitialTheme());
  isDark$ = this.darkSubject.asObservable();

  constructor() {
    // Sync the DOM class with the stored preference on service init
    this.setDark(this.isDark);
  }

  private loadInitialTheme(): boolean {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
    } catch {}
    // Default to light mode - no system preference fallback
    return false;
  }

  get isDark(): boolean {
    return this.darkSubject.getValue();
  }

  setDark(isDark: boolean) {
    try {
      if (isDark) document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
      localStorage.setItem(this.STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {}
    this.darkSubject.next(isDark);
  }

  toggle() {
    this.setDark(!this.isDark);
  }

  // Ensure the currently stored theme is applied (useful after service injection)
  apply() {
    this.setDark(this.isDark);
  }
}
