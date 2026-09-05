import {
  isPlatformBrowser
} from '@angular/common';

import {
  DOCUMENT,
  Injectable,
  PLATFORM_ID,
  inject,
  signal
} from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'omar-portfolio-theme';

  private readonly document =
    inject(DOCUMENT);

  private readonly isBrowser =
    isPlatformBrowser(inject(PLATFORM_ID));

  readonly theme = signal<ThemeMode>('dark');

  constructor() {
    this.initializeTheme();
  }

  /**
   * `origin` is where the click happened. When the browser supports
   * view transitions the new theme is revealed as a circle growing
   * out of that point instead of snapping over the whole page.
   */
  toggleTheme(
    origin?: { x: number; y: number }
  ): void {
    const newTheme: ThemeMode =
      this.theme() === 'dark' ? 'light' : 'dark';

    if (
      !this.isBrowser ||
      typeof this.document.startViewTransition !==
        'function' ||
      this.prefersReducedMotion()
    ) {
      this.setTheme(newTheme);

      return;
    }

    const transition =
      this.document.startViewTransition(
        () => this.setTheme(newTheme)
      );

    if (!origin) {
      return;
    }

    void transition.ready.then(() => {
      const { x, y } = origin;

      /* Reach the farthest corner so nothing is left uncovered. */
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      this.document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 520,
          easing: 'cubic-bezier(0.22, 0.68, 0.28, 1)',
          pseudoElement:
            '::view-transition-new(root)'
        }
      );
    });
  }

  setTheme(theme: ThemeMode): void {
    this.applyTheme(theme, true);
  }

  private prefersReducedMotion(): boolean {
    return window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
  }

  private initializeTheme(): void {
    let initialTheme: ThemeMode = 'dark';

    if (this.isBrowser) {
      try {
        const savedTheme = localStorage.getItem(
          this.storageKey
        );

        /*
          Matches the pre-paint script in index.html: no OS
          preference lookup, so a first visit is always dark. If
          these two ever disagree the page flashes one theme and
          then swaps to the other.
        */
        if (
          savedTheme === 'light' ||
          savedTheme === 'dark'
        ) {
          initialTheme = savedTheme;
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
