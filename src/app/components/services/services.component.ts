import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject
} from '@angular/core';

import {
  SpotlightDirective
} from '../../core/directives/spotlight.directive';

import {
  TiltDirective
} from '../../core/directives/tilt.directive';

import {
  LanguageService,
  PortfolioLanguage
} from '../../core/services/language.service';

interface LocalizedText {
  en: string;
  ar: string;
}

type ServiceIcon =
  | 'application'
  | 'commerce'
  | 'system'
  | 'api';

interface Service {
  id: string;
  icon: ServiceIcon;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
}

interface ServicesUiText {
  kicker: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  includesLabel: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  ctaSecondary: string;
}

@Component({
  selector: 'app-services',
  imports: [SpotlightDirective, TiltDirective],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServicesComponent {
  readonly languageService =
    inject(LanguageService);

  readonly whatsappUrl =
    'https://wa.me/201029328465?text=Hi%20Omar%2C%20I%20would%20like%20to%20discuss%20a%20web%20development%20project.';

  readonly currentLanguage =
    computed<PortfolioLanguage>(() =>
      this.languageService
        .currentLanguage()
    );

  readonly services: Service[] = [
    {
      id: 'web-applications',
      icon: 'application',

      title: {
        en: 'Web Applications & Dashboards',
        ar: 'تطبيقات ولوحات تحكم'
      },

      description: {
        en: 'Angular front ends backed by ASP.NET Core APIs — built for teams that need to see and act on their data every day.',
        ar: 'واجهات Angular مدعومة بـ APIs مبنية على ASP.NET Core، لفرق تحتاج متابعة بياناتها والتصرف بناءً عليها يوميًا.'
      },

      deliverables: [
        {
          en: 'Role-based access and authentication',
          ar: 'صلاحيات ومصادقة حسب الدور'
        },
        {
          en: 'Data tables, filters and reporting views',
          ar: 'جداول بيانات وفلاتر وتقارير'
        },
        {
          en: 'Responsive layouts down to mobile',
          ar: 'تصميم متجاوب حتى الهواتف'
        }
      ]
    },

    {
      id: 'ecommerce',
      icon: 'commerce',

      title: {
        en: 'E-commerce Platforms',
        ar: 'متاجر إلكترونية'
      },

      description: {
        en: 'Storefronts that carry a real catalog, a working cart and a checkout path a customer can finish without help.',
        ar: 'متاجر بكتالوج حقيقي وسلة شراء ومسار إتمام طلب يستطيع العميل إنهاءه بنفسه.'
      },

      deliverables: [
        {
          en: 'Product catalog and search',
          ar: 'كتالوج منتجات وبحث'
        },
        {
          en: 'Cart and checkout workflow',
          ar: 'سلة مشتريات ومسار إتمام الطلب'
        },
        {
          en: 'Admin panel for products and orders',
          ar: 'لوحة إدارة للمنتجات والطلبات'
        }
      ]
    },

    {
      id: 'business-systems',
      icon: 'system',

      title: {
        en: 'Internal & Business Systems',
        ar: 'أنظمة داخلية للأعمال'
      },

      description: {
        en: 'Approval flows, records and management tools shaped around how the business already works, not around a template.',
        ar: 'مسارات موافقات وسجلات وأدوات إدارة مبنية حول طريقة عمل الشركة فعليًا، لا حول قالب جاهز.'
      },

      deliverables: [
        {
          en: 'Approval and workflow logic',
          ar: 'منطق الموافقات وسير العمل'
        },
        {
          en: 'Data management and validation',
          ar: 'إدارة البيانات والتحقق منها'
        },
        {
          en: 'Integration with existing systems',
          ar: 'ربط مع الأنظمة القائمة'
        }
      ]
    },

    {
      id: 'apis',
      icon: 'api',

      title: {
        en: 'APIs & Integrations',
        ar: 'واجهات برمجية وتكاملات'
      },

      description: {
        en: 'REST APIs on ASP.NET Core and SQL Server, documented and stable enough for other teams to build on.',
        ar: 'واجهات REST على ASP.NET Core وSQL Server، موثّقة ومستقرة بما يكفي لبناء فرق أخرى عليها.'
      },

      deliverables: [
        {
          en: 'REST endpoints with clear contracts',
          ar: 'نقاط REST بعقود واضحة'
        },
        {
          en: 'Entity Framework Core data layer',
          ar: 'طبقة بيانات Entity Framework Core'
        },
        {
          en: 'Third-party service integration',
          ar: 'ربط خدمات خارجية'
        }
      ]
    }
  ];

  readonly uiText =
    computed<ServicesUiText>(() => {
      if (
        this.currentLanguage() === 'ar'
      ) {
        return {
          kicker: 'الخدمات',

          titleStart:
            'ما أقدمه',

          titleAccent:
            'للعملاء.',

          description:
            'أعمل على المشروع من الواجهة إلى قاعدة البيانات والنشر، فتتعامل مع مسؤول واحد بدلًا من تنسيق عدة أطراف.',

          includesLabel: 'يشمل',

          ctaTitle:
            'مشروعك لا يشبه أيًا مما سبق؟',

          ctaDescription:
            'احكِ لي الفكرة والمشكلة التي تريد حلّها، ونحدد معًا الحل التقني المناسب.',

          ctaButton: 'ابدأ محادثة',

          ctaSecondary: 'شاهد المشاريع'
        };
      }

      return {
        kicker: 'Services',

        titleStart:
          'What I build',

        titleAccent:
          'for clients.',

        description:
          'I take a project from interface to database to deployment, so you deal with one person instead of coordinating several.',

        includesLabel: 'Includes',

        ctaTitle:
          'Your project does not fit any of these?',

        ctaDescription:
          'Tell me the idea and the problem you want solved, and we will define the right technical approach together.',

        ctaButton: 'Start a conversation',

        ctaSecondary: 'See the work'
      };
    });

  text(
    value: LocalizedText
  ): string {
    return value[
      this.currentLanguage()
    ];
  }

  serviceNumber(
    index: number
  ): string {
    return (index + 1)
      .toString()
      .padStart(2, '0');
  }
}
