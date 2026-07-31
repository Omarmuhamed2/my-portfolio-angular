import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

import {
  Inject,
  Injectable,
  PLATFORM_ID,
  signal
} from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'omar-portfolio-theme';
  private readonly isBrowser: boolean;

  readonly theme = signal<ThemeMode>('dark');

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.initializeTheme();
  }

  toggleTheme(): void {
    const newTheme: ThemeMode =
      this.theme() === 'dark' ? 'light' : 'dark';

    this.setTheme(newTheme);
  }

  setTheme(theme: ThemeMode): void {
    this.applyTheme(theme, true);
  }

  private initializeTheme(): void {
    let initialTheme: ThemeMode = 'dark';

    if (this.isBrowser) {
      try {
        const savedTheme = localStorage.getItem(
          this.storageKey
        );

        if (
          savedTheme === 'light' ||
          savedTheme === 'dark'
        ) {
          initialTheme = savedTheme;
        } else {
          const prefersLight = window.matchMedia(
            '(prefers-color-scheme: light)'
          ).matches;

          initialTheme = prefersLight
            ? 'light'
            : 'dark';
        }
      } catch {
        initialTheme = 'dark';
      }
    }

    this.applyTheme(initialTheme, false);
  }

  private applyTheme(
    theme: ThemeMode,
    saveToStorage: boolean
  ): void {
    this.theme.set(theme);

    const htmlElement =
      this.document.documentElement;

    htmlElement.dataset['theme'] = theme;
    htmlElement.style.colorScheme = theme;

    if (saveToStorage && this.isBrowser) {
      try {
        localStorage.setItem(
          this.storageKey,
          theme
        );
      } catch {
        // Website will continue working
        // even if storage is disabled.
      }
    }
  }
}
