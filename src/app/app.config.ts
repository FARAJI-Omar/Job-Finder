import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { favoritesReducer } from './core/store/favorite/favorite.reducers';
import { applicationsReducer } from './core/store/application/application.reducers';
import { FavoriteEffects } from './core/store/favorite/favorite.effects';
import { ApplicationEffects } from './core/store/application/application.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore({ favorites: favoritesReducer, applications: applicationsReducer }),
    provideEffects(FavoriteEffects, ApplicationEffects)
]
};
