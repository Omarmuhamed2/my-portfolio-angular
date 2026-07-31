import {
  AfterViewInit,
  Component,
  Inject,
  OnDestroy,
  PLATFORM_ID
} from '@angular/core';

import {
  isPlatformBrowser
} from '@angular/common';

import {
  NavbarComponent
} from './components/navbar/navbar.component';

import {
  HeroComponent
} from './components/hero/hero.component';

import {
  AboutComponent
} from './components/about/about.component';

import {
  SkillsComponent
} from './components/skills/skills.component';

import {
  ProjectsComponent
} from './components/projects/projects.component';



import {
  EducationComponent
} from './components/education/education.component';

import {
  CoursesComponent
} from './components/courses/courses.component';

import {
  ContactComponent
} from './components/contact/contact.component';

import {
  FooterComponent
} from './components/footer/footer.component';

import {
  ThemeService
} from './core/services/theme.service';

import {
  LanguageService
} from './core/services/language.service';
import { ExperienceComponent } from './components/experience/experience.component';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ExperienceComponent,
    EducationComponent,
    CoursesComponent,
    ContactComponent,
    FooterComponent
  ],

  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent
  implements AfterViewInit, OnDestroy {

  private revealObserver?:
    IntersectionObserver;

  private readonly isBrowser:
    boolean;

  constructor(
    @Inject(PLATFORM_ID)
    platformId: object,

    private readonly themeService:
      ThemeService,

    private readonly languageService:
      LanguageService
  ) {
    this.isBrowser =
      isPlatformBrowser(platformId);

    void this.themeService;
    void this.languageService;
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    const elements =
      document.querySelectorAll<HTMLElement>(
        '.reveal'
      );

    const reducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

    if (
      reducedMotion ||
      !('IntersectionObserver' in window)
    ) {
      elements.forEach(element => {
        element.classList.add('visible');
      });

      return;
    }

    this.revealObserver =
      new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add(
              'visible'
            );

            this.revealObserver?.unobserve(
              entry.target
            );
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -8% 0px'
        }
      );

    elements.forEach(element => {
      this.revealObserver?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }
}
