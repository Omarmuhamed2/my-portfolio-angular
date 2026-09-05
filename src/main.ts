import {
  provideZonelessChangeDetection
} from '@angular/core';

import {
  bootstrapApplication
} from '@angular/platform-browser';

import { AppComponent } from './app/app.component';

/*
  Zoneless: Angular no longer patches every
  timer, promise and event on the page, so
  change detection only runs when a signal
  or a real template event says so.
*/
bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection()
  ]
}).catch(err => console.error(err));
