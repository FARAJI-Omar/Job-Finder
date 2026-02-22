import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Apply persisted theme as early as possible to avoid
// a flash of un-themed content.
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
  } else if (saved === 'light') {
    document.documentElement.classList.remove('dark');
  }
} catch (e) {
  // ignore
}

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
