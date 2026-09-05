import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  inject,
  signal
} from '@angular/core';

import {
  MagneticDirective
} from '../../core/directives/magnetic.directive';

import {
  ThemeService
} from '../../core/services/theme.service';

import {
  LanguageService
} from '../../core/services/language.service';

interface NavItem {
  id: string;
  labelKey: string;
}

@Component({
    selector: 'app-navbar',
    imports: [MagneticDirective],
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent
  implements AfterViewInit, OnDestroy {

  readonly themeService =
    inject(ThemeService);

  readonly languageService =
    inject(LanguageService);

  /*
    Signals, not plain fields: the app runs
    zoneless, so only signal writes (or real
    template events) repaint the navbar.
  */
  readonly isMenuOpen = signal(false);
  readonly isScrolled = signal(false);
  readonly activeSection = signal('hero');

  readonly navItems: NavItem[] = [
    {
      id: 'hero',
      labelKey: 'nav.home'
    },
    {
      id: 'services',
      labelKey: 'nav.services'
    },
    {
      id: 'about',
      labelKey: 'nav.about'
    },
    {
      id: 'projects',
      labelKey: 'nav.projects'
    },
    {
      id: 'contact',
      labelKey: 'nav.contact'
    }
  ];

  private scrollFrame = 0;

  ngAfterViewInit(): void {
    this.syncWithScroll();
  }

  toggleMenu(): void {
    const open = !this.isMenuOpen();

    this.isMenuOpen.set(open);

    document.body.classList.toggle(
      'menu-open',
      open
    );
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);

    document.body.classList.remove(
      'menu-open'
    );
  }

  toggleTheme(event: MouseEvent): void {
    /*
      Pass the click point so the theme change can be revealed as a
      circle expanding from the button rather than a hard swap.
      A keyboard activation reports 0,0 — fall back to the button's
      own centre in that case.
    */
    const target =
      event.currentTarget as HTMLElement | null;

    let origin =
      event.clientX || event.clientY
        ? { x: event.clientX, y: event.clientY }
        : undefined;

    if (!origin && target) {
      const box =
        target.getBoundingClientRect();

      origin = {
        x: box.left + box.width / 2,
        y: box.top + box.height / 2
      };
    }

    this.themeService.toggleTheme(origin);
  }

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

  navigateTo(
    sectionId: string,
    event: Event
  ): void {
    event.preventDefault();

    const section =
      document.getElementById(sectionId);

    if (!section) {
      return;
    }

    this.activeSection.set(sectionId);
    this.closeMenu();

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.requestScrollSync();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth > 900) {
      this.closeMenu();
    }

    this.requestScrollSync();
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeMenu();
  }

  /*
    Scroll driven instead of an
    IntersectionObserver: the sections below the
    hero are rendered by @defer, so they do not
    exist yet when the navbar boots. Looking them
    up on scroll keeps the highlight correct
    whenever they eventually appear.
  */
  private requestScrollSync(): void {
    if (this.scrollFrame) {
      return;
    }

    this.scrollFrame =
      requestAnimationFrame(() => {
        this.scrollFrame = 0;
        this.syncWithScroll();
      });
  }

  private syncWithScroll(): void {
    this.isScrolled.set(
      window.scrollY > 24
    );

    const activationLine = 140;

    let active = this.navItems[0].id;

    for (const item of this.navItems) {
      const section =
        document.getElementById(item.id);

      if (!section) {
        continue;
      }

      if (
        section.getBoundingClientRect()
          .top <= activationLine
      ) {
        active = item.id;
      }
    }

    const atPageBottom =
      window.innerHeight +
        window.scrollY >=
      document.documentElement
        .scrollHeight - 4;

    if (atPageBottom) {
      const lastRendered = [
        ...this.navItems
      ]
        .reverse()
        .find(item =>
          document.getElementById(item.id)
        );

      if (lastRendered) {
        active = lastRendered.id;
      }
    }

    this.activeSection.set(active);
  }

  ngOnDestroy(): void {
    if (this.scrollFrame) {
      cancelAnimationFrame(
        this.scrollFrame
      );
    }

    document.body.classList.remove(
      'menu-open'
    );
  }
}
