import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    // ✅ Fix warning SSR
    provideHttpClient(withFetch()),

    // ✅ For ngModel
    importProvidersFrom(FormsModule),
  ],
};