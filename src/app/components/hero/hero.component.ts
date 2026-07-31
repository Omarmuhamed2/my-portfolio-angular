import {
  Component,
  Inject,
  OnDestroy,
  PLATFORM_ID
} from '@angular/core';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import {
  LanguageService
} from '../../core/services/language.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent
  implements OnDestroy {

  private readonly isBrowser: boolean;

  private focusTimer?:
    ReturnType<typeof setInterval>;

  activeFocusIndex = 0;

  /*
    I unified the WhatsApp number
    with the number visible in your
    contact section.
  */
  readonly whatsappUrl =
    'https://wa.me/201029328465?text=Hi%20Omar%2C%20I%20would%20like%20to%20discuss%20a%20web%20development%20project.';

  constructor(
    readonly languageService:
      LanguageService,

    @Inject(PLATFORM_ID)
    platformId: object
  ) {
    this.isBrowser =
      isPlatformBrowser(platformId);

    if (this.isBrowser) {
      this.focusTimer = setInterval(
        () => {
          const words =
            this.languageService
              .focusWords[
                this.languageService
                  .currentLanguage()
              ];

          this.activeFocusIndex =
            (
              this.activeFocusIndex + 1
            ) % words.length;
        },
        2400
      );
    }
  }

  get currentFocus(): string {
    const language =
      this.languageService
        .currentLanguage();

    const words =
      this.languageService
        .focusWords[language];

    return words[
      this.activeFocusIndex %
      words.length
    ];
  }

  scrollToProjects(
    event: Event
  ): void {
    event.preventDefault();

    document
      .getElementById('projects')
      ?.scrollIntoView({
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
