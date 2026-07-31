import {
  DOCUMENT,
  isPlatformBrowser
} from '@angular/common';

import {
  computed,
  Inject,
  Injectable,
  PLATFORM_ID,
  signal
} from '@angular/core';

export type PortfolioLanguage = 'en' | 'ar';

interface TranslationValue {
  en: string;
  ar: string;
}

const translations: Record<
  string,
  TranslationValue
> = {
  /* ========================================
     Navbar
  ======================================== */

  'nav.home': {
    en: 'Home',
    ar: 'الرئيسية'
  },

  'nav.about': {
    en: 'About',
    ar: 'عني'
  },

  'nav.skills': {
    en: 'Skills',
    ar: 'المهارات'
  },

  'nav.projects': {
    en: 'Projects',
    ar: 'المشاريع'
  },

  'nav.contact': {
    en: 'Contact',
    ar: 'تواصل معي'
  },

  'nav.cta': {
    en: 'Let’s talk',
    ar: 'ابدأ مشروعك'
  },

  'nav.menu': {
    en: 'Toggle navigation menu',
    ar: 'فتح وإغلاق القائمة'
  },

  'nav.homeAria': {
    en: 'Omar Mohamed portfolio home',
    ar: 'الصفحة الرئيسية لمعرض أعمال عمر محمد'
  },

  /* ========================================
     Controls
  ======================================== */

  'theme.light': {
    en: 'Switch to light mode',
    ar: 'التبديل إلى الوضع الفاتح'
  },

  'theme.dark': {
    en: 'Switch to dark mode',
    ar: 'التبديل إلى الوضع الداكن'
  },

  'language.switch': {
    en: 'Switch to Arabic',
    ar: 'Switch to English'
  },

  /* ========================================
     Hero
  ======================================== */

  'hero.availability': {
    en: 'Available for selected freelance projects',
    ar: 'متاح حاليًا لمشاريع عمل حر مختارة'
  },

  'hero.eyebrow': {
    en: 'Full-Stack Developer',
    ar: 'مطور Full-Stack'
  },

  'hero.stack': {
    en: 'Angular & ASP.NET Core',
    ar: 'Angular و ASP.NET Core'
  },

  'hero.titleStart': {
    en: 'I turn business ideas into',
    ar: 'أحوّل أفكار الأعمال إلى'
  },

  'hero.titleAccent': {
    en: 'fast, reliable web products.',
    ar: 'منتجات ويب سريعة وموثوقة.'
  },

  'hero.introStart': {
    en: 'I’m',
    ar: 'أنا'
  },

  'hero.introEnd': {
    en: 'I design and build complete web experiences from interface to API and deployment.',
    ar: 'أصمم وأطوّر تجارب ويب متكاملة من الواجهة إلى الـAPI والنشر.'
  },

  'hero.description': {
    en: 'Focused on dashboards, e-commerce platforms, internal systems, authentication, and scalable REST APIs.',
    ar: 'متخصص في لوحات التحكم والمتاجر الإلكترونية والأنظمة الداخلية والمصادقة وواجهات REST القابلة للتوسع.'
  },

  'hero.focusLabel': {
    en: 'Currently building',
    ar: 'أعمل حاليًا على'
  },

  'hero.explore': {
    en: 'Explore my work',
    ar: 'شاهد مشاريعي'
  },

  'hero.start': {
    en: 'Start a project',
    ar: 'ابدأ مشروعًا'
  },

  'hero.projectsValue': {
    en: '3+',
    ar: '+3'
  },

  'hero.projectsLabel': {
    en: 'Live client projects',
    ar: 'مشاريع عملاء مباشرة'
  },

  'hero.deliveryValue': {
    en: 'End-to-end',
    ar: 'متكامل'
  },

  'hero.deliveryLabel': {
    en: 'Design to deployment',
    ar: 'من التصميم إلى النشر'
  },

  'hero.statusLabel': {
    en: 'Current status',
    ar: 'الحالة الحالية'
  },

  'hero.statusValue': {
    en: 'Open to freelance',
    ar: 'متاح للعمل الحر'
  },

  'hero.codeTitle': {
    en: 'production-ready.ts',
    ar: 'production-ready.ts'
  },

  'hero.visualRole': {
    en: 'Full-Stack Solutions',
    ar: 'حلول Full-Stack'
  },

  'hero.visualQuality': {
    en: 'Scalable & secure',
    ar: 'قابلة للتوسع وآمنة'
  },

  'hero.photoAlt': {
    en: 'Omar Mohamed, Angular and ASP.NET Core Full-Stack Developer',
    ar: 'عمر محمد مطور Angular وASP.NET Core'
  },

  /* ========================================
     About
  ======================================== */

  'about.kicker': {
    en: 'About Me',
    ar: 'نبذة عني'
  },

  'about.titleStart': {
    en: 'More than writing code.',
    ar: 'أكثر من مجرد كتابة كود.'
  },

  'about.titleAccent': {
    en: 'I build solutions that support real work.',
    ar: 'أبني حلولًا تدعم العمل الحقيقي.'
  },

  'about.description': {
    en: 'I combine frontend development, backend engineering, and practical business thinking to create complete web applications.',
    ar: 'أجمع بين تطوير الواجهات والهندسة الخلفية وفهم احتياجات الأعمال لإنشاء تطبيقات ويب متكاملة.'
  },

  'about.introStart': {
    en: 'I’m',
    ar: 'أنا'
  },

  'about.introRole': {
    en: 'a Full-Stack Developer focused on Angular and ASP.NET Core.',
    ar: 'مطور Full-Stack متخصص في Angular وASP.NET Core.'
  },

  'about.paragraphOne': {
    en: 'I develop responsive dashboards, e-commerce platforms, internal business systems, authentication solutions, and secure REST APIs. My goal is to create software that is clear for users and maintainable for developers.',
    ar: 'أطوّر لوحات تحكم متجاوبة ومتاجر إلكترونية وأنظمة أعمال داخلية وحلول مصادقة وواجهات REST آمنة. هدفي هو إنشاء برامج واضحة للمستخدمين وسهلة الصيانة للمطورين.'
  },

  'about.paragraphTwo': {
    en: 'Alongside freelance projects, I contribute to internal applications involving dashboards, approval workflows, data management, and integrations with existing systems. This experience has strengthened my ability to work with production systems and real business requirements.',
    ar: 'إلى جانب مشاريع العمل الحر، أساهم في تطبيقات داخلية تشمل لوحات تحكم ومسارات موافقات وإدارة بيانات وربطًا مع أنظمة قائمة. وقد عززت هذه الخبرة قدرتي على التعامل مع أنظمة الإنتاج ومتطلبات الأعمال الحقيقية.'
  },

  'about.explore': {
    en: 'Explore my projects',
    ar: 'شاهد مشاريعي'
  },

  'about.discuss': {
    en: 'Discuss a project',
    ar: 'ناقش مشروعك'
  },

  'about.snapshotLabel': {
    en: 'Developer snapshot',
    ar: 'لمحة سريعة'
  },

  'about.stackLabel': {
    en: 'Core technologies',
    ar: 'التقنيات الأساسية'
  },

  'about.statOneValue': {
    en: 'Full-Stack',
    ar: 'Full-Stack'
  },

  'about.statOneLabel': {
    en: 'Frontend and backend delivery',
    ar: 'تطوير الواجهة والخلفية'
  },

  'about.statTwoValue': {
    en: '3+',
    ar: '+3'
  },

  'about.statTwoLabel': {
    en: 'Live client projects',
    ar: 'مشاريع عملاء مباشرة'
  },

  'about.statThreeValue': {
    en: 'Production',
    ar: 'Production'
  },

  'about.statThreeLabel': {
    en: 'Real business systems',
    ar: 'أنظمة أعمال حقيقية'
  },

  'about.status': {
    en: 'Available for selected freelance work',
    ar: 'متاح لمشاريع عمل حر مختارة'
  },

  'about.capabilitiesLabel': {
    en: 'How I work',
    ar: 'طريقة عملي'
  },

  'about.capabilityOneTitle': {
    en: 'Complete Development',
    ar: 'تطوير متكامل'
  },

  'about.capabilityOneDescription': {
    en: 'Building the Angular interface and ASP.NET Core backend as one connected solution.',
    ar: 'تطوير واجهة Angular وخلفية ASP.NET Core كحل واحد متكامل.'
  },

  'about.capabilityTwoTitle': {
    en: 'Business-Focused Systems',
    ar: 'أنظمة موجهة للأعمال'
  },

  'about.capabilityTwoDescription': {
    en: 'Creating dashboards, workflows, and management tools around real operational needs.',
    ar: 'إنشاء لوحات تحكم ومسارات عمل وأدوات إدارة مبنية على احتياجات تشغيلية حقيقية.'
  },

  'about.capabilityThreeTitle': {
    en: 'Maintainable Architecture',
    ar: 'بنية سهلة الصيانة'
  },

  'about.capabilityThreeDescription': {
    en: 'Using reusable components, clear responsibilities, and scalable backend services.',
    ar: 'استخدام مكونات قابلة لإعادة الاستخدام ومسؤوليات واضحة وخدمات خلفية قابلة للتوسع.'
  },

  'about.capabilityFourTitle': {
    en: 'Production Mindset',
    ar: 'عقلية الإنتاج'
  },

  'about.capabilityFourDescription': {
    en: 'Considering security, reliability, performance, and continuous improvement from the beginning.',
    ar: 'مراعاة الأمان والاعتمادية والأداء والتحسين المستمر منذ بداية المشروع.'
  },

  /* ========================================
     Skills
  ======================================== */

  'skills.kicker': {
    en: 'Technical Expertise',
    ar: 'الخبرات التقنية'
  },

  'skills.titleStart': {
    en: 'A practical stack for building',
    ar: 'مجموعة تقنيات عملية لبناء'
  },

  'skills.titleAccent': {
    en: 'complete web products.',
    ar: 'منتجات ويب متكاملة.'
  },

  'skills.description': {
    en: 'My stack covers user interfaces, backend services, databases, integrations, testing, and the tools needed to move from an idea to a deployed application.',
    ar: 'تغطي تقنياتي واجهات المستخدم والخدمات الخلفية وقواعد البيانات والتكاملات والاختبار والأدوات اللازمة لتحويل الفكرة إلى تطبيق منشور.'
  },

  'skills.categoriesLabel': {
    en: 'Expertise areas',
    ar: 'مجالات الخبرة'
  },

  'skills.selectedLabel': {
    en: 'Selected expertise',
    ar: 'المجال المحدد'
  },

  'skills.coreLabel': {
    en: 'Core',
    ar: 'أساسي'
  },

  'skills.usageLabel': {
    en: 'Used for',
    ar: 'يُستخدم في'
  },

  'skills.frontendTitle': {
    en: 'Frontend Development',
    ar: 'تطوير الواجهات'
  },

  'skills.frontendDescription': {
    en: 'Responsive, maintainable, and user-focused web interfaces.',
    ar: 'واجهات ويب متجاوبة وسهلة الصيانة ومصممة حول احتياجات المستخدم.'
  },

  'skills.frontendUsage': {
    en: 'Dashboards, e-commerce interfaces, admin panels, forms, and responsive business applications.',
    ar: 'لوحات التحكم وواجهات المتاجر الإلكترونية ولوحات الإدارة والنماذج وتطبيقات الأعمال المتجاوبة.'
  },

  'skills.backendTitle': {
    en: 'Backend Engineering',
    ar: 'الهندسة الخلفية'
  },

  'skills.backendDescription': {
    en: 'Secure APIs, authentication, integrations, and business logic.',
    ar: 'واجهات API آمنة ومصادقة وتكاملات ومنطق أعمال.'
  },

  'skills.backendUsage': {
    en: 'REST APIs, authentication systems, role-based access, application services, and backend integrations.',
    ar: 'واجهات REST وأنظمة المصادقة والصلاحيات والخدمات التطبيقية والتكاملات الخلفية.'
  },

  'skills.databaseTitle': {
    en: 'Database & Data',
    ar: 'قواعد البيانات'
  },

  'skills.databaseDescription': {
    en: 'Structured data storage and reliable access to application information.',
    ar: 'تخزين منظم للبيانات ووصول موثوق إلى معلومات التطبيق.'
  },

  'skills.databaseUsage': {
    en: 'Relational database design, data management, reporting, filtering, and backend persistence.',
    ar: 'تصميم قواعد البيانات العلائقية وإدارة البيانات والتقارير والتصفية وحفظ بيانات التطبيقات.'
  },

  'skills.toolsTitle': {
    en: 'Tools & Workflow',
    ar: 'الأدوات وسير العمل'
  },

  'skills.toolsDescription': {
    en: 'Development, debugging, API testing, planning, and collaboration tools.',
    ar: 'أدوات التطوير وتصحيح الأخطاء واختبار الـAPI والتخطيط والتعاون.'
  },

  'skills.toolsUsage': {
    en: 'Source control, API testing, debugging, interface planning, and daily development workflows.',
    ar: 'إدارة الإصدارات واختبار الـAPI وتصحيح الأخطاء وتخطيط الواجهات وسير العمل اليومي.'
  },

  'skills.workflowLabel': {
    en: 'Development workflow',
    ar: 'مراحل التطوير'
  },

  'skills.workflowOne': {
    en: 'Understand',
    ar: 'فهم'
  },

  'skills.workflowTwo': {
    en: 'Design',
    ar: 'تصميم'
  },

  'skills.workflowThree': {
    en: 'Build',
    ar: 'تطوير'
  },

  'skills.workflowFour': {
    en: 'Test',
    ar: 'اختبار'
  },

  'skills.workflowFive': {
    en: 'Deploy',
    ar: 'نشر'
  },

  'skills.noteTitle': {
    en: 'Continuous improvement',
    ar: 'تطوير مستمر'
  },

  'skills.noteDescription': {
    en: 'I continue improving my Angular and ASP.NET Core skills through production work, client projects, and practical application development.',
    ar: 'أواصل تطوير مهاراتي في Angular وASP.NET Core من خلال العمل على أنظمة إنتاج ومشاريع عملاء وتطبيقات عملية.'
  }
};

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly storageKey =
    'omar-portfolio-language';

  private readonly isBrowser: boolean;

  readonly currentLanguage =
    signal<PortfolioLanguage>('en');

  readonly direction = computed(() => {
    return this.currentLanguage() === 'ar'
      ? 'rtl'
      : 'ltr';
  });

  readonly focusWords: Record<
    PortfolioLanguage,
    string[]
  > = {
    en: [
      'business dashboards',
      'e-commerce platforms',
      'secure REST APIs'
    ],

    ar: [
      'لوحات تحكم للأعمال',
      'متاجر إلكترونية',
      'واجهات REST آمنة'
    ]
  };

  constructor(
    @Inject(DOCUMENT)
    private readonly document: Document,

    @Inject(PLATFORM_ID)
    platformId: object
  ) {
    this.isBrowser =
      isPlatformBrowser(platformId);

    this.initializeLanguage();
  }

  t(key: string): string {
    const value = translations[key];

    if (!value) {
      return key;
    }

    return value[
      this.currentLanguage()
    ];
  }

  toggleLanguage(): void {
    const newLanguage:
      PortfolioLanguage =
      this.currentLanguage() === 'en'
        ? 'ar'
        : 'en';

    this.setLanguage(newLanguage);
  }

  setLanguage(
    language: PortfolioLanguage
  ): void {
    this.applyLanguage(
      language,
      true
    );
  }

  private initializeLanguage(): void {
    let initialLanguage:
      PortfolioLanguage = 'en';

    if (this.isBrowser) {
      try {
        const savedLanguage =
          localStorage.getItem(
            this.storageKey
          );

        if (
          savedLanguage === 'en' ||
          savedLanguage === 'ar'
        ) {
          initialLanguage =
            savedLanguage;
        }
      } catch {
        initialLanguage = 'en';
      }
    }

    this.applyLanguage(
      initialLanguage,
      false
    );
  }

  private applyLanguage(
    language: PortfolioLanguage,
    saveToStorage: boolean
  ): void {
    this.currentLanguage.set(
      language
    );

    const htmlElement =
      this.document.documentElement;

    htmlElement.lang = language;

    htmlElement.dir =
      language === 'ar'
        ? 'rtl'
        : 'ltr';

    if (
      saveToStorage &&
      this.isBrowser
    ) {
      try {
        localStorage.setItem(
          this.storageKey,
          language
        );
      } catch {
        // The website still works
        // when local storage is disabled.
      }
    }
  }
}
