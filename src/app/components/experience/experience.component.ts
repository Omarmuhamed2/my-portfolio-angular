import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject
} from '@angular/core';



import {
  LanguageService,
  PortfolioLanguage
} from '../../core/services/language.service';

import {
  TechIconComponent
} from '../../core/components/tech-icon/tech-icon.component';

interface LocalizedText {
  en: string;
  ar: string;
}

interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  type: LocalizedText;
  description: LocalizedText;
  responsibilities: LocalizedText[];
  technologies: string[];
  current?: boolean;
  confidential?: boolean;
}

interface ExperienceUiText {
  kicker: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  responsibilities: string;
  technologies: string;
  current: string;
  confidential: string;
  experienceLabel: string;
}

@Component({
    selector: 'app-experience',
    imports: [TechIconComponent],
    templateUrl: './experience.component.html',
    styleUrls: ['./experience.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {
  readonly experiences:
    ExperienceItem[] = [
    {
      id: 'freelance',

      role: {
        en: 'Freelance Full-Stack Developer',
        ar: 'مطور Full-Stack مستقل'
      },

      organization: {
        en: 'Client Web Projects',
        ar: 'مشاريع ويب للعملاء'
      },

      period: {
        en: '2025 – Present',
        ar: '2025 – حتى الآن'
      },

      type: {
        en: 'Freelance Experience',
        ar: 'خبرة عمل حر'
      },

      description: {
        en: 'Designing and developing responsive websites and full-stack applications for real clients, from interface planning to development, integration, and deployment.',
        ar: 'تصميم وتطوير مواقع وتطبيقات Full-Stack متجاوبة لعملاء حقيقيين، بداية من تخطيط الواجهة وحتى التطوير والربط والنشر.'
      },

      responsibilities: [
        {
          en: 'Building responsive Angular interfaces for business and professional websites.',
          ar: 'تطوير واجهات Angular متجاوبة لمواقع الأعمال والمواقع المهنية.'
        },
        {
          en: 'Developing backend services and REST APIs using ASP.NET Core.',
          ar: 'تطوير الخدمات الخلفية وواجهات REST باستخدام ASP.NET Core.'
        },
        {
          en: 'Integrating databases, authentication, and client requirements into complete applications.',
          ar: 'ربط قواعد البيانات والمصادقة ومتطلبات العملاء داخل تطبيقات متكاملة.'
        },
        {
          en: 'Deploying projects and applying requested improvements after delivery.',
          ar: 'نشر المشاريع وتنفيذ التحسينات المطلوبة بعد التسليم.'
        }
      ],

      technologies: [
        'Angular',
        'TypeScript',
        'SCSS',
        'ASP.NET Core',
        'C#',
        'SQL Server',
        'Firebase',
        'Vercel'
      ],

      current: true
    },

    {
      id: 'internal-systems',

      role: {
        en: 'Full-Stack Developer',
        ar: 'مطور Full-Stack'
      },

      organization: {
        en: 'Internal Business Applications',
        ar: 'تطبيقات أعمال داخلية'
      },

      period: {
        en: '2025 – Present',
        ar: '2025 – حتى الآن'
      },

      type: {
        en: 'Professional Experience',
        ar: 'خبرة مهنية'
      },

      description: {
        en: 'Contributing to internal production applications that support business operations, data management, approval processes, and integrations with existing systems.',
        ar: 'المساهمة في تطبيقات داخلية تعمل في بيئة الإنتاج وتدعم عمليات الأعمال وإدارة البيانات ومسارات الموافقات والربط مع الأنظمة القائمة.'
      },

      responsibilities: [
        {
          en: 'Developing role-based dashboards and data-management interfaces.',
          ar: 'تطوير لوحات تحكم وواجهات إدارة بيانات مبنية على الصلاحيات.'
        },
        {
          en: 'Implementing approval workflows and business rules.',
          ar: 'تنفيذ مسارات الموافقات وقواعد العمل.'
        },
        {
          en: 'Building and consuming REST APIs for application features.',
          ar: 'تطوير واستخدام واجهات واستخدام واجهات REST لخصائص التطبيق.'
        },
        {
          en: 'Maintaining existing features and supporting continuous system improvements.',
          ar: 'صيانة الخصائص الحالية ودعم التحسين المستمر للنظام.'
        }
      ],

      technologies: [
        'Angular',
        'ASP.NET Core',
        'REST APIs',
        'SQL Server',
        'Authentication',
        'Authorization',
        'Git'
      ],

      current: true,
      confidential: true
    }
  ];

  readonly languageService =
    inject(LanguageService);

  readonly currentLanguage =
    computed<PortfolioLanguage>(() =>
      this.languageService
        .currentLanguage()
    );

  readonly uiText =
    computed<ExperienceUiText>(() => {
    if (
      this.currentLanguage() === 'ar'
    ) {
      return {
        kicker: 'الخبرة العملية',

        titleStart:
          'خبرة عملية في تطوير',

        titleAccent:
          'أنظمة ويب حقيقية.',

        description:
          'خبرة في مشاريع العملاء وتطبيقات الأعمال الداخلية، مع التركيز على بناء حلول متكاملة وقابلة للصيانة وآمنة.',

        responsibilities:
          'المسؤوليات والمساهمات',

        technologies:
          'التقنيات المستخدمة',

        current:
          'مستمر حاليًا',

        confidential:
          'تفاصيل المشروع سرية',

        experienceLabel:
          'المسار المهني'
      };
    }

    return {
      kicker: 'Professional Experience',

      titleStart:
        'Practical experience building',

      titleAccent:
        'real web systems.',

      description:
        'Experience across client projects and internal business applications, with a focus on complete, maintainable, and secure web solutions.',

      responsibilities:
        'Responsibilities & contributions',

      technologies:
        'Technologies',

      current:
        'Currently active',

      confidential:
        'Project details are confidential',

      experienceLabel:
        'Career timeline'
    };
  });

  text(
    value: LocalizedText
  ): string {
    return value[
      this.currentLanguage()
    ];
  }

  trackByExperienceId(
    index: number,
    experience: ExperienceItem
  ): string {
    return experience.id;
  }
}
