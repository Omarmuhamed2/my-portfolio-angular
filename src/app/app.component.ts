import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  PLATFORM_ID,
  inject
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
  ExperienceComponent
} from './components/experience/experience.component';

import {
  ServicesComponent
} from './components/services/services.component';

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

@Component({
    selector: 'app-root',
    imports: [
        NavbarComponent,
        HeroComponent,
        AboutComponent,
        SkillsComponent,
        ProjectsComponent,
        ExperienceComponent,
        ServicesComponent,
        CoursesComponent,
        ContactComponent,
        FooterComponent
    ],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent
  implements AfterViewInit, OnDestroy {

  private readonly isBrowser =
    isPlatformBrowser(inject(PLATFORM_ID));

  /*
    Injected for their side effects: both apply
    the stored theme / language to <html> as
    soon as the app boots.
  */
  private readonly themeService =
    inject(ThemeService);

  private readonly languageService =
    inject(LanguageService);

  private revealObserver?:
    IntersectionObserver;

  /*
    Sections below the hero are rendered by
    @defer, so their .reveal elements do not
    exist on first paint. This watches for them
    and hands them to the observer as they land.
  */
  private contentObserver?:
    MutationObserver;

  private rescanFrame = 0;

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    void this.themeService;
    void this.languageService;

    const reducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

    if (
      reducedMotion ||
      !('IntersectionObserver' in window)
    ) {
      this.watchForNewSections(
        () => this.revealEverything()
      );

      this.revealEverything();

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

    this.watchForNewSections(
      () => this.observePending()
    );

    this.observePending();
  }

  private revealEverything(): void {
    this.pendingReveals().forEach(
      element => {
        element.dataset['revealBound'] =
          'true';

        element.classList.add('visible');
      }
    );
  }

  private observePending(): void {
    this.pendingReveals().forEach(
      element => {
        element.dataset['revealBound'] =
          'true';

        this.revealObserver?.observe(
          element
        );
      }
    );
  }

  private pendingReveals():
    HTMLElement[] {
    return Array.from(
      document.querySelectorAll<HTMLElement>(
        '.reveal:not([data-reveal-bound])'
      )
    );
  }

  private watchForNewSections(
    onChange: () => void
  ): void {
    if (!('MutationObserver' in window)) {
      return;
    }

    this.contentObserver =
      new MutationObserver(() => {
        if (this.rescanFrame) {
          return;
        }

        this.rescanFrame =
          requestAnimationFrame(() => {
            this.rescanFrame = 0;
            onChange();
          });
      });

    this.contentObserver.observe(
      document.body,
      {
        childList: true,
        subtree: true
      }
    );
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
    this.contentObserver?.disconnect();

    if (this.rescanFrame) {
      cancelAnimationFrame(
        this.rescanFrame
      );
    }
  }
}
