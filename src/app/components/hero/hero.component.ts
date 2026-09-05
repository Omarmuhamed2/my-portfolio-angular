import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  PLATFORM_ID,
  computed,
  inject,
  signal
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import {
  CountUpDirective
} from '../../core/directives/count-up.directive';

import {
  MagneticDirective
} from '../../core/directives/magnetic.directive';

import {
  ParallaxDirective
} from '../../core/directives/parallax.directive';

import {
  LanguageService
} from '../../core/services/language.service';

import {
  TechIconComponent
} from '../../core/components/tech-icon/tech-icon.component';

@Component({
    selector: 'app-hero',
    imports: [
        CountUpDirective,
        MagneticDirective,
        ParallaxDirective,
        TechIconComponent
    ],
    templateUrl: './hero.component.html',
    styleUrls: ['./hero.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent
  implements OnDestroy {

  readonly languageService =
    inject(LanguageService);

  private readonly isBrowser =
    isPlatformBrowser(inject(PLATFORM_ID));

  private focusTimer?:
    ReturnType<typeof setInterval>;

  private readonly focusTick =
    signal(0);

  /*
    I unified the WhatsApp number
    with the number visible in your
    contact section.
  */
  readonly whatsappUrl =
    'https://wa.me/201029328465?text=Hi%20Omar%2C%20I%20would%20like%20to%20discuss%20a%20web%20development%20project.';

  /*
    The marquee needs the same list twice so the second copy is
    already in place when the first scrolls out. Rendering it from
    an array keeps the duplication out of the template.

    `icon` is the id of a <symbol> in the sprite at the top of the
    ticker. Only technologies with a real mark are listed — an
    invented logo beside nine official ones looks worse than no
    logo at all.
  */
  readonly stack: readonly string[] = [
    'Angular',
    'TypeScript',
    'RxJS',
    'ASP.NET Core',
    'C#',
    'MySQL',
    'SCSS',
    'Postman',
    'Git',
    'GitHub'
  ];

  readonly tickerPasses:
    readonly number[] = [0, 1];

  /*
    The headline is rendered one word per mask so each can rise
    into place on load. Splitting here keeps the template free of
    string handling and re-splits automatically on language change.
  */
  readonly titleWords = computed(() =>
    this.languageService
      .t('hero.titleStart')
      .split(/\s+/)
      .filter(Boolean)
  );

  readonly accentWords = computed(() =>
    this.languageService
      .t('hero.titleAccent')
      .split(/\s+/)
      .filter(Boolean)
  );

  /*
    Each word sits in its own mask with no whitespace between the
    spans, so the rendered heading reads as one run-on string to a
    screen reader. This is what the h1 is actually announced as.
  */
  readonly titleLabel = computed(() =>
    [
      ...this.titleWords(),
      ...this.accentWords()
    ].join(' ')
  );

  /*
    Signal based so the rotating word
    repaints without Zone.js. Only this
    component re-renders on each tick.
  */
  readonly currentFocus = computed(
    () => {
      const words =
        this.languageService.focusWords[
          this.languageService
            .currentLanguage()
        ];

      return words[
        this.focusTick() % words.length
      ];
    }
  );

  /*
    A one-item list so the template can `@for` over it and get a
    fresh element per word. Interpolating the string directly would
    reuse the same node and the entry animation would never replay.
  */
  readonly focusFrame = computed(() =>
    [this.currentFocus()]
  );

  constructor() {
    if (this.isBrowser) {
      this.focusTimer = setInterval(
        () => {
          this.focusTick.update(
            tick => tick + 1
          );
        },
        2400
      );
    }
  }

  scrollToProjects(
    event: Event
  ): void {
    this.scrollTo(event, 'projects');
  }

  scrollToServices(
    event: Event
  ): void {
    this.scrollTo(event, 'services');
  }

  private scrollTo(
    event: Event,
    id: string
  ): void {
    const target =
      document.getElementById(id);

    /*
      The section may still be a deferred placeholder. Leaving the
      default anchor jump in place means the link keeps working
      while the chunk is on its way.
    */
    if (!target) {
      return;
    }

    event.preventDefault();

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  ngOnDestroy(): void {
    if (this.focusTimer) {
      clearInterval(
        this.focusTimer
      );
    }
  }
}
