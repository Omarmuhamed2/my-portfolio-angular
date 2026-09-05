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

interface LocalizedText {
  en: string;
  ar: string;
}

interface EducationData {
  degree: LocalizedText;
  university: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  grade: LocalizedText;
  specialization: LocalizedText;
  description: LocalizedText;
  foundations: string[];
}

interface EducationUiText {
  kicker: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  degreeLabel: string;
  educationLabel: string;
  periodLabel: string;
  gradeLabel: string;
  specializationLabel: string;
  foundationsLabel: string;
  honor: string;
}

@Component({
    selector: 'app-education',
    imports: [],
    templateUrl: './education.component.html',
    styleUrls: ['./education.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent {
  /*
    غيّر البيانات الموجودة هنا
    حسب بيانات تعليمك الحقيقية.
  */

  readonly education:
    EducationData = {
    degree: {
      en: 'Bachelor’s Degree',
      ar: 'درجة البكالوريوس'
    },

    university: {
      en: 'Add Your University Name',
      ar: 'أضف اسم الجامعة'
    },

    location: {
      en: 'Egypt',
      ar: 'مصر'
    },

    period: {
      en: 'Add Study Period',
      ar: 'أضف فترة الدراسة'
    },

    grade: {
      en: 'Add Grade if Applicable',
      ar: 'أضف التقدير إن وجد'
    },

    specialization: {
      en: 'Add Your Major or Specialization',
      ar: 'أضف التخصص الدراسي'
    },

    description: {
      en: 'Academic study provided a foundation in programming, databases, software concepts, problem solving, and the principles used in modern web development.',
      ar: 'وفرت الدراسة الأكاديمية أساسًا في البرمجة وقواعد البيانات ومفاهيم البرمجيات وحل المشكلات والمبادئ المستخدمة في تطوير تطبيقات الويب الحديثة.'
    },

    foundations: [
      'Programming Fundamentals',
      'Object-Oriented Programming',
      'Database Concepts',
      'Problem Solving',
      'Software Engineering',
      'Web Development'
    ]
  };

  readonly languageService =
    inject(LanguageService);

  readonly currentLanguage =
    computed<PortfolioLanguage>(() =>
      this.languageService
        .currentLanguage()
    );

  readonly uiText =
    computed<EducationUiText>(() => {
    if (
      this.currentLanguage() === 'ar'
    ) {
      return {
        kicker: 'التعليم',

        titleStart:
          'أساس أكاديمي يدعم',

        titleAccent:
          'التطوير العملي.',

        description:
          'التعليم الأكاديمي الذي ساعدني على تطوير فهم قوي للبرمجة وقواعد البيانات وحل المشكلات وهندسة البرمجيات.',

        degreeLabel:
          'المؤهل الأكاديمي',

        educationLabel:
          'التعليم الجامعي',

        periodLabel:
          'فترة الدراسة',

        gradeLabel:
          'التقدير',

        specializationLabel:
          'التخصص',

        foundationsLabel:
          'الأساس الأكاديمي',

        honor:
          'درجة البكالوريوس'
      };
    }

    return {
      kicker: 'Education',

      titleStart:
        'Academic foundations supporting',

      titleAccent:
        'practical development.',

      description:
        'Academic education that helped build my understanding of programming, databases, problem solving, and software engineering.',

      degreeLabel:
        'Academic degree',

      educationLabel:
        'University education',

      periodLabel:
        'Study period',

      gradeLabel:
        'Grade',

      specializationLabel:
        'Specialization',

      foundationsLabel:
        'Academic foundation',

      honor:
        'Bachelor’s Degree'
    };
  });

  text(
    value: LocalizedText
  ): string {
    return value[
      this.currentLanguage()
    ];
  }
}
