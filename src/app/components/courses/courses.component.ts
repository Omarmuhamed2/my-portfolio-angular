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

type CourseType =
  | 'certificate'
  | 'self-learning';

interface Course {
  id: string;
  title: LocalizedText;
  organization: LocalizedText;
  date: LocalizedText;
  description: LocalizedText;
  skills: string[];
  type: CourseType;
  featured?: boolean;
  certificateUrl?: string;
}

interface CoursesUiText {
  kicker: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  certificate: string;
  selfLearning: string;
  viewCertificate: string;
  continuousLearning: string;
  coursesLabel: string;
}

@Component({
    selector: 'app-courses',
    imports: [TechIconComponent],
    templateUrl: './courses.component.html',
    styleUrls: ['./courses.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CoursesComponent {
  readonly courses:
    Course[] = [
    {
      id: 'php-full-stack',

      title: {
        en: 'PHP Full-Stack Development',
        ar: 'تطوير PHP Full-Stack'
      },

      organization: {
        en: 'CLS Learning Solutions',
        ar: 'CLS Learning Solutions'
      },

      date: {
        en: 'Dec 2023 – Mar 2024',
        ar: 'ديسمبر 2023 – مارس 2024'
      },

      description: {
        en: 'Completed structured full-stack training covering responsive frontend development, relational database design, server-side development, and Laravel fundamentals.',
        ar: 'إتمام تدريب منظم في تطوير Full-Stack شمل تطوير الواجهات المتجاوبة وتصميم قواعد البيانات العلائقية وتطوير الخوادم وأساسيات Laravel.'
      },

      skills: [
        'HTML',
        'CSS',
        'Responsive Design',
        'JavaScript',
        'jQuery',
        'PHP',
        'Laravel',
        'MySQL',
        'Database Design'
      ],

      type: 'certificate',
      featured: true

      /*
        عندما تضيف الشهادة:
        certificateUrl:
          'assets/certificates/php-full-stack-certificate.pdf'
      */
    },

    {
      id: 'angular-learning',

      title: {
        en: 'Angular Frontend Development',
        ar: 'تطوير الواجهات باستخدام Angular'
      },

      organization: {
        en: 'Self-Directed Learning & Practical Projects',
        ar: 'تعلم ذاتي ومشاريع عملية'
      },

      date: {
        en: '2025 – Present',
        ar: '2025 – حتى الآن'
      },

      description: {
        en: 'Continuous practical learning focused on maintainable Angular applications, reusable interfaces, API integration, authentication flows, and responsive business dashboards.',
        ar: 'تعلم عملي مستمر يركز على تطبيقات Angular القابلة للصيانة والواجهات القابلة لإعادة الاستخدام وربط الـAPI ومسارات المصادقة ولوحات التحكم المتجاوبة.'
      },

      skills: [
        'Angular',
        'TypeScript',
        'RxJS',
        'Components',
        'Routing',
        'Services',
        'HTTP Client',
        'Route Guards',
        'Reactive Forms'
      ],

      type: 'self-learning'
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
    computed<CoursesUiText>(() => {
    if (
      this.currentLanguage() === 'ar'
    ) {
      return {
        kicker: 'التعلم المستمر',

        titleStart:
          'تعلم وتدريب يدعمان',

        titleAccent:
          'التطوير العملي.',

        description:
          'تدريب رسمي وتعلم ذاتي مستمر يدعمان خبرتي العملية في تطوير الواجهات والأنظمة الخلفية وتطبيقات Full-Stack.',

        certificate:
          'شهادة تدريب',

        selfLearning:
          'تعلم ذاتي',

        viewCertificate:
          'عرض الشهادة',

        continuousLearning:
          'تعلم عملي مستمر',

        coursesLabel:
          'مسار التعلم'
      };
    }

    return {
      kicker:
        'Continuous Learning',

      titleStart:
        'Learning and training supporting',

      titleAccent:
        'practical development.',

      description:
        'Formal training and continuous self-learning that support my practical experience in frontend, backend, and full-stack web development.',

      certificate:
        'Certificate',

      selfLearning:
        'Self-Learning',

      viewCertificate:
        'View Certificate',

      continuousLearning:
        'Continuous practical learning',

      coursesLabel:
        'Learning path'
    };
  });

  text(
    value: LocalizedText
  ): string {
    return value[
      this.currentLanguage()
    ];
  }

  getTypeLabel(
    type: CourseType
  ): string {
    return type === 'certificate'
      ? this.uiText().certificate
      : this.uiText().selfLearning;
  }

  trackByCourseId(
    index: number,
    course: Course
  ): string {
    return course.id;
  }
}
