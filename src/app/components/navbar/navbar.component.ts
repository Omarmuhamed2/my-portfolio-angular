import {
  AfterViewInit,
  Component,
  HostListener,
  OnDestroy
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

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
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent
  implements AfterViewInit, OnDestroy {

  isMenuOpen = false;
  isScrolled = false;
  activeSection = 'hero';

  readonly navItems: NavItem[] = [
    {
      id: 'hero',
      labelKey: 'nav.home'
    },
    {
      id: 'about',
      labelKey: 'nav.about'
    },
    {
      id: 'skills',
      labelKey: 'nav.skills'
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

  private sectionObserver?: IntersectionObserver;

  constructor(
    readonly themeService: ThemeService,
    readonly languageService: LanguageService
  ) {}

  ngAfterViewInit(): void {
    this.updateScrollState();
    this.observeSections();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;

    document.body.classList.toggle(
      'menu-open',
      this.isMenuOpen
    );
  }

  closeMenu(): void {
    this.isMenuOpen = false;

    document.body.classList.remove(
      'menu-open'
    );
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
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

    this.activeSection = sectionId;
    this.closeMenu();

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  private observeSections(): void {
    if (!('IntersectionObserver' in window)) {
      return;
    }

    const sections = this.navItems
      .map(item =>
        document.getElementById(item.id)
      )
      .filter(
        (
          section
        ): section is HTMLElement =>
          section instanceof HTMLElement
      );

    if (!sections.length) {
      return;
    }

    this.sectionObserver =
      new IntersectionObserver(
        entries => {
          const visibleSections = entries
            .filter(entry =>
              entry.isIntersecting
            )
            .sort(
              (first, second) =>
                second.intersectionRatio -
                first.intersectionRatio
            );

          const activeEntry =
            visibleSections[0];

          if (activeEntry) {
            this.activeSection =
              activeEntry.target.id;
          }
        },
        {
          root: null,
          rootMargin:
            '-105px 0px -58% 0px',

          threshold: [
            0.12,
            0.3,
            0.55
          ]
        }
      );

    sections.forEach(section => {
      this.sectionObserver?.observe(section);
    });
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateScrollState();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth > 900) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeMenu();
  }

  private updateScrollState(): void {
    this.isScrolled =
      window.scrollY > 24;
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();

    document.body.classList.remove(
      'menu-open'
    );
  }
}
