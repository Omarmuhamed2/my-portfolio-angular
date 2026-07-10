import {
  AfterViewInit,
  Component,
  HostListener,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';

interface NavItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  isMenuOpen = false;
  isScrolled = false;
  activeSection = 'hero';

  readonly navItems: NavItem[] = [
    {
      id: 'hero',
      label: 'Home'
    },
    {
      id: 'about',
      label: 'About'
    },
    {
      id: 'skills',
      label: 'Skills'
    },
    {
      id: 'projects',
      label: 'Projects'
    },
    {
      id: 'contact',
      label: 'Contact'
    }
  ];

  private sectionObserver?: IntersectionObserver;

  ngAfterViewInit(): void {
    this.updateScrollState();
    this.observeSections();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  navigateTo(sectionId: string, event: Event): void {
    event.preventDefault();

    const section = document.getElementById(sectionId);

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
    const sections = this.navItems
      .map(item => document.getElementById(item.id))
      .filter(
        (section): section is HTMLElement =>
          section instanceof HTMLElement
      );

    if (!sections.length) {
      return;
    }

    this.sectionObserver = new IntersectionObserver(
      entries => {
        const visibleSections = entries
          .filter(entry => entry.isIntersecting)
          .sort(
            (first, second) =>
              second.intersectionRatio - first.intersectionRatio
          );

        const mostVisibleSection = visibleSections[0];

        if (mostVisibleSection) {
          this.activeSection = mostVisibleSection.target.id;
        }
      },
      {
        root: null,
        rootMargin: '-90px 0px -55% 0px',
        threshold: [0.15, 0.3, 0.5, 0.7]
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
    if (window.innerWidth > 800) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeMenu();
  }

  private updateScrollState(): void {
    this.isScrolled = window.scrollY > 20;
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
  }
}
