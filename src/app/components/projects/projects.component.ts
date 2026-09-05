import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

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

import {
  TechIconComponent
} from '../../core/components/tech-icon/tech-icon.component';

type ProjectType =
  | 'client'
  | 'personal'
  | 'professional';

type ProjectStatus =
  | 'live'
  | 'production'
  | 'academic'
  | 'confidential';

type ProjectFilter =
  | 'all'
  | ProjectType;

interface LocalizedText {
  en: string;
  ar: string;
}

interface Project {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  role: LocalizedText;
  highlights: LocalizedText[];
  tech: string[];
  type: ProjectType;
  year: string;
  status: ProjectStatus;
  featured: boolean;
  image?: string;
  link?: string;
  github?: string;
}

interface ProjectsUiText {
  kicker: string;
  titleStart: string;
  titleAccent: string;
  description: string;

  filters: Record<
    ProjectFilter,
    string
  >;

  projectTypes: Record<
    ProjectType,
    string
  >;

  statuses: Record<
    ProjectStatus,
    string
  >;

  featuredLabel: string;
  highlightsLabel: string;
  technologiesLabel: string;
  viewLive: string;
  viewCode: string;
  previewLabel: string;
  openWebsiteAria: string;

  moreExperience: string;
  additionalTitle: string;
  projectSingular: string;
  projectPlural: string;

  showing: string;
  of: string;
  results: string;
  noProjectsTitle: string;
  noProjectsDescription: string;
}

@Component({
    selector: 'app-projects',
    imports: [CommonModule,
        SpotlightDirective,
        TiltDirective, TechIconComponent],
    templateUrl: './projects.component.html',
    styleUrls: ['./projects.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  readonly languageService =
    inject(LanguageService);

  readonly activeFilter =
    signal<ProjectFilter>('all');

  readonly filters:
    ProjectFilter[] = [
    'all',
    'client',
    'professional',
    'personal'
  ];

  readonly projects: Project[] = [
    {
      id: 'whitelight',

      title: {
        en: 'WhiteLight E-commerce Store',
        ar: 'متجر WhiteLight الإلكتروني'
      },

      description: {
        en: 'A production e-commerce platform developed for a real client, featuring a responsive product catalog, shopping cart, checkout workflow, and complete backend integration.',
        ar: 'منصة تجارة إلكترونية تم تطويرها لعميل حقيقي، وتضم كتالوج منتجات متجاوبًا وسلة مشتريات وخطوات إتمام الطلب وربطًا متكاملًا مع النظام الخلفي.'
      },

      role: {
        en: 'Full-Stack Developer',
        ar: 'مطور Full-Stack'
      },

      highlights: [
        {
          en: 'Responsive product catalog and shopping experience',
          ar: 'كتالوج منتجات وتجربة تسوق متجاوبة'
        },
        {
          en: 'Shopping cart and checkout workflow',
          ar: 'سلة مشتريات ومسار متكامل لإتمام الطلب'
        },
        {
          en: 'Frontend, API, and database integration',
          ar: 'ربط الواجهة والـAPI وقاعدة البيانات'
        }
      ],

      tech: [
        'Angular',
        'TypeScript',
        'ASP.NET Core',
        'C#',
        'SQL Server',
        'REST APIs'
      ],

      type: 'client',
      year: '2025',
      status: 'production',
      featured: true,
      image: 'assets/whitelight.webp',
      link: 'https://whitelightstore.com/'
    },

    {
      id: 'mohamed-ibrahim-legal',

      title: {
        en: 'Mohamed Ibrahim Legal Portfolio',
        ar: 'الموقع المهني للمستشار محمد إبراهيم'
      },

      description: {
        en: 'A professional Arabic portfolio developed for Mohamed Ibrahim, a Court of Cassation lawyer and legal consultant. The website presents his expertise, services, academic background, conferences, achievements, and contact information.',
        ar: 'موقع مهني باللغة العربية تم تطويره للمستشار محمد إبراهيم، المحامي بالنقض والمستشار القانوني، لعرض خبراته وخدماته ومؤهلاته الأكاديمية ومؤتمراته وإنجازاته وبيانات التواصل معه.'
      },

      role: {
        en: 'UI Designer & Frontend Developer',
        ar: 'مصمم واجهات ومطور Frontend'
      },

      highlights: [
        {
          en: 'Professional Arabic and RTL user experience',
          ar: 'تجربة عربية احترافية مع دعم RTL'
        },
        {
          en: 'Responsive presentation of legal services and experience',
          ar: 'عرض متجاوب للخدمات والخبرات القانونية'
        },
        {
          en: 'Custom visual identity and Vercel deployment',
          ar: 'هوية بصرية مخصصة ونشر على Vercel'
        }
      ],

      tech: [
        'Angular',
        'TypeScript',
        'SCSS',
        'RTL',
        'Responsive Design',
        'Vercel'
      ],

      type: 'client',
      year: '2026',
      status: 'live',
      featured: true,
      image:
        'assets/mohamed-ibrahim-portfolio.webp',
      link:
        'https://mohamed-ibrahim-portfolio-gamma.vercel.app/'
    },

    {
      id: 'abdullah-real-estate',

      title: {
        en: 'Abdullah AS Real Estate',
        ar: 'منصة عبدالله للعقارات'
      },

      description: {
        en: 'A responsive real estate platform for browsing property listings in Istanbul, built with Angular and Firebase with fast navigation and a mobile-friendly interface.',
        ar: 'منصة عقارية متجاوبة لتصفح العقارات المتاحة في إسطنبول، تم تطويرها باستخدام Angular وFirebase مع تنقل سريع وتجربة مناسبة للهواتف.'
      },

      role: {
        en: 'Frontend Developer',
        ar: 'مطور Frontend'
      },

      highlights: [
        {
          en: 'Responsive property browsing experience',
          ar: 'تجربة متجاوبة لتصفح العقارات'
        },
        {
          en: 'Firebase data and authentication integration',
          ar: 'ربط البيانات والمصادقة باستخدام Firebase'
        },
        {
          en: 'Fast navigation and mobile-first interface',
          ar: 'تنقل سريع وواجهة موجهة للهواتف'
        }
      ],

      tech: [
        'Angular',
        'TypeScript',
        'Firebase',
        'Firestore',
        'Firebase Auth',
        'Firebase Storage'
      ],

      type: 'client',
      year: '2025',
      status: 'live',
      featured: true,
      image: 'assets/realstate1.webp',
      link:
        'https://realstate-phi-smoky.vercel.app'
    },

    {
      id: 'internal-business-systems',

      title: {
        en: 'Internal Business Systems',
        ar: 'أنظمة أعمال داخلية'
      },

      description: {
        en: 'Contributing to confidential internal applications involving role-based dashboards, approval workflows, data-management tools, REST APIs, and integrations with existing systems.',
        ar: 'المساهمة في تطبيقات داخلية سرية تشمل لوحات تحكم مبنية على الصلاحيات ومسارات موافقات وأدوات إدارة بيانات وواجهات REST وربطًا مع أنظمة قائمة.'
      },

      role: {
        en: 'Full-Stack Developer',
        ar: 'مطور Full-Stack'
      },

      highlights: [
        {
          en: 'Role-based dashboards and user access',
          ar: 'لوحات تحكم وصلاحيات مبنية على الأدوار'
        },
        {
          en: 'Approval workflows and data-management tools',
          ar: 'مسارات موافقات وأدوات لإدارة البيانات'
        },
        {
          en: 'Integration with existing business systems',
          ar: 'الربط مع أنظمة الأعمال الحالية'
        }
      ],

      tech: [
        'Angular',
        'ASP.NET Core',
        'REST APIs',
        'SQL Server',
        'Authentication',
        'Authorization'
      ],

      type: 'professional',
      year: '2025',
      status: 'confidential',
      featured: false
    },

    {
      id: 'attendance-system',

      title: {
        en: 'Camera-Based Attendance System',
        ar: 'نظام حضور باستخدام الكاميرا'
      },

      description: {
        en: 'A graduation project that uses scheduled camera capture to record classroom attendance automatically through a web application operating on a local network.',
        ar: 'مشروع تخرج يستخدم التقاط الصور المجدول بالكاميرا لتسجيل حضور الطلاب تلقائيًا من خلال تطبيق ويب يعمل على شبكة محلية.'
      },

      role: {
        en: 'Graduation Project Developer',
        ar: 'مطور مشروع التخرج'
      },

      highlights: [
        {
          en: 'Scheduled camera capture',
          ar: 'التقاط صور مجدول بالكاميرا'
        },
        {
          en: 'Automated classroom attendance recording',
          ar: 'تسجيل تلقائي لحضور الطلاب'
        },
        {
          en: 'Web application operating on a local network',
          ar: 'تطبيق ويب يعمل على شبكة محلية'
        }
      ],

      tech: [
        'Web Application',
        'Camera Integration',
        'Automation',
        'Local Network'
      ],

      type: 'personal',
      year: '2023',
      status: 'academic',
      featured: false
    }
  ];

  readonly currentLanguage =
    computed<PortfolioLanguage>(() =>
      this.languageService
        .currentLanguage()
    );

  readonly uiText =
    computed<ProjectsUiText>(() => {
    if (
      this.currentLanguage() === 'ar'
    ) {
      return {
        kicker: 'أعمال مختارة',

        titleStart:
          'مشاريع تم تطويرها',

        titleAccent:
          'للاستخدام الحقيقي.',

        description:
          'مجموعة من مشاريع العملاء والخبرات المهنية والمشاريع الأكاديمية التي تم تطويرها مع التركيز على سهولة الاستخدام والتصميم المتجاوب والبنية القابلة للصيانة.',

        filters: {
          all: 'جميع المشاريع',
          client: 'مشاريع العملاء',
          professional: 'خبرة مهنية',
          personal: 'مشاريع شخصية'
        },

        projectTypes: {
          client: 'مشروع عميل',
          professional: 'خبرة مهنية',
          personal: 'مشروع شخصي'
        },

        statuses: {
          live: 'مباشر',
          production: 'قيد التشغيل',
          academic: 'أكاديمي',
          confidential: 'سري'
        },

        featuredLabel:
          'مشروع مميز',

        highlightsLabel:
          'أهم المميزات',

        technologiesLabel:
          'التقنيات المستخدمة',

        viewLive:
          'زيارة الموقع',

        viewCode:
          'عرض الكود',

        previewLabel:
          'مشاهدة الموقع',

        openWebsiteAria:
          'فتح الموقع المباشر لمشروع',

        moreExperience:
          'خبرات إضافية',

        additionalTitle:
          'مشاريع أخرى',

        projectSingular:
          'مشروع',

        projectPlural:
          'مشاريع',

        showing:
          'عرض',

        of:
          'من',

        results:
          'مشاريع',

        noProjectsTitle:
          'لا توجد مشاريع في هذا التصنيف',

        noProjectsDescription:
          'اختر تصنيفًا آخر لعرض المشاريع المتاحة.'
      };
    }

    return {
      kicker: 'Selected Work',

      titleStart:
        'Projects designed for',

      titleAccent:
        'real-world use.',

      description:
        'A selection of client, professional, and academic projects developed with a focus on usability, responsive design, and maintainable architecture.',

      filters: {
        all: 'All projects',
        client: 'Client work',
        professional:
          'Professional',
        personal:
          'Personal'
      },

      projectTypes: {
        client: 'Client Project',
        professional:
          'Professional Experience',
        personal:
          'Personal Project'
      },

      statuses: {
        live: 'Live',
        production: 'Production',
        academic: 'Academic',
        confidential: 'Confidential'
      },

      featuredLabel:
        'Featured project',

      highlightsLabel:
        'Project highlights',

      technologiesLabel:
        'Technologies',

      viewLive:
        'View live website',

      viewCode:
        'View code',

      previewLabel:
        'View live website',

      openWebsiteAria:
        'Open live website for',

      moreExperience:
        'More experience',

      additionalTitle:
        'Additional Projects',

      projectSingular:
        'Project',

      projectPlural:
        'Projects',

      showing:
        'Showing',

      of:
        'of',

      results:
        'projects',

      noProjectsTitle:
        'No projects in this category',

      noProjectsDescription:
        'Choose another filter to view the available projects.'
    };
    });

  readonly filteredProjects =
    computed<Project[]>(() => {
      if (
        this.activeFilter() === 'all'
      ) {
        return this.projects;
      }

      return this.projects.filter(
        project =>
          project.type ===
          this.activeFilter()
      );
    });

  readonly featuredProjects =
    computed<Project[]>(() =>
      this.filteredProjects().filter(
        project => project.featured
      )
    );

  readonly additionalProjects =
    computed<Project[]>(() =>
      this.filteredProjects().filter(
        project => !project.featured
      )
    );

  readonly hasProjects =
    computed(() =>
      this.filteredProjects().length > 0
    );

  setFilter(
    filter: ProjectFilter
  ): void {
    this.activeFilter.set(filter);
  }

  text(
    value: LocalizedText
  ): string {
    return value[
      this.currentLanguage()
    ];
  }

  getProjectNumber(
    project: Project
  ): string {
    const index =
      this.projects.indexOf(project);

    return (index + 1)
      .toString()
      .padStart(2, '0');
  }

  getFilterCount(
    filter: ProjectFilter
  ): number {
    if (filter === 'all') {
      return this.projects.length;
    }

    return this.projects.filter(
      project =>
        project.type === filter
    ).length;
  }

  getProjectTypeClass(
    type: ProjectType
  ): string {
    return `type-${type}`;
  }

  getStatusClass(
    status: ProjectStatus
  ): string {
    return `status-${status}`;
  }

  trackByProjectId(
    index: number,
    project: Project
  ): string {
    return project.id;
  }
}
