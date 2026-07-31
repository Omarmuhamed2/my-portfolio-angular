import {
  Component
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  LanguageService
} from '../../core/services/language.service';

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
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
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
