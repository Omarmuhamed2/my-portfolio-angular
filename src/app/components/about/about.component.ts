import {
  ChangeDetectionStrategy,
  Component
} from '@angular/core';



import {
  CountUpDirective
} from '../../core/directives/count-up.directive';

import {
  LanguageService
} from '../../core/services/language.service';

import {
  TechIconComponent
} from '../../core/components/tech-icon/tech-icon.component';

interface AboutCapability {
  number: string;
  titleKey: string;
  descriptionKey: string;
  icon: 'development' | 'business' | 'architecture' | 'production';
}

interface AboutStatistic {
  valueKey: string;
  labelKey: string;
}

@Component({
    selector: 'app-about',
    imports: [CountUpDirective, TechIconComponent],
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {
  readonly whatsappUrl =
    'https://wa.me/201029328465?text=Hi%20Omar%2C%20I%20would%20like%20to%20discuss%20a%20web%20development%20project.';

  readonly technologies: string[] = [
    'Angular',
    'TypeScript',
    'RxJS',
    'ASP.NET Core',
    'C#',
    'REST APIs',
    'Entity Framework Core',
    'SQL Server',
    'Git',
    'Postman'
  ];

  /*
    The marquee needs the list twice: the track scrolls exactly
    half its width, so the copy is already in place when it loops.
    The duplicate is hidden from assistive tech in the template.
  */
  readonly marqueeTechnologies: string[] = [
    ...this.technologies,
    ...this.technologies
  ];

  readonly statistics:
    AboutStatistic[] = [
    {
      valueKey:
        'about.statOneValue',

      labelKey:
        'about.statOneLabel'
    },
    {
      valueKey:
        'about.statTwoValue',

      labelKey:
        'about.statTwoLabel'
    },
    {
      valueKey:
        'about.statThreeValue',

      labelKey:
        'about.statThreeLabel'
    }
  ];

  readonly capabilities:
    AboutCapability[] = [
    {
      number: '01',
      titleKey:
        'about.capabilityOneTitle',

      descriptionKey:
        'about.capabilityOneDescription',

      icon: 'development'
    },
    {
      number: '02',
      titleKey:
        'about.capabilityTwoTitle',

      descriptionKey:
        'about.capabilityTwoDescription',

      icon: 'business'
    },
    {
      number: '03',
      titleKey:
        'about.capabilityThreeTitle',

      descriptionKey:
        'about.capabilityThreeDescription',

      icon: 'architecture'
    },
    {
      number: '04',
      titleKey:
        'about.capabilityFourTitle',

      descriptionKey:
        'about.capabilityFourDescription',

      icon: 'production'
    }
  ];

  constructor(
    readonly languageService:
      LanguageService
  ) {}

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
}
