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

interface ContactUiText {
  kicker: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  availability: string;
  cardTitle: string;
  cardDescription: string;
  whatsapp: string;
  email: string;
  phoneLabel: string;
  phoneDescription: string;
  emailLabel: string;
  emailDescription: string;
  profilesLabel: string;
  profilesDescription: string;
  responseLabel: string;
  responseValue: string;
  locationLabel: string;
  locationValue: string;
}

@Component({
    selector: 'app-contact',
    imports: [],
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {
  readonly phoneNumber =
    '+201029328465';

  readonly emailAddress =
    'omarmuhammedd49@gmail.com';

  readonly whatsappUrl =
    'https://wa.me/201029328465?text=Hi%20Omar%2C%20I%20would%20like%20to%20discuss%20a%20web%20development%20project.';

  readonly emailUrl =
    'mailto:omarmuhammedd49@gmail.com?subject=Web%20Development%20Project%20Inquiry';

  readonly projectTypes: string[] = [
    'Dashboards',
    'E-commerce',
    'Business Systems',
    'REST APIs',
    'Portfolio Websites'
  ];

  readonly languageService =
    inject(LanguageService);

  readonly currentLanguage =
    computed<PortfolioLanguage>(() =>
      this.languageService
        .currentLanguage()
    );

  readonly uiText =
    computed<ContactUiText>(() => {
    if (
      this.currentLanguage() === 'ar'
    ) {
      return {
        kicker: 'تواصل معي',

        titleStart:
          'لديك فكرة مشروع؟',

        titleAccent:
          'لنحوّلها إلى منتج حقيقي.',

        description:
          'سواء كنت تحتاج إلى لوحة تحكم أو متجر إلكتروني أو نظام إدارة داخلي أو تطبيق Full-Stack متكامل، يمكنك التواصل معي لمناقشة متطلبات المشروع.',

        availability:
          'متاح لمشاريع عمل حر مختارة',

        cardTitle:
          'دعنا نناقش مشروع الويب القادم.',

        cardDescription:
          'أرسل لي فكرتك والمشكلة التي تريد حلها والخصائص التي تحتاج إليها، وسنحدد الحل التقني المناسب باستخدام Angular وASP.NET Core.',

        whatsapp:
          'ابدأ عبر WhatsApp',

        email:
          'أرسل بريدًا إلكترونيًا',

        phoneLabel:
          'رقم الهاتف',

        phoneDescription:
          'للاتصال أو التواصل عبر WhatsApp',

        emailLabel:
          'البريد الإلكتروني',

        emailDescription:
          'للمشاريع والفرص المهنية',

        profilesLabel:
          'الحسابات المهنية',

        profilesDescription:
          'تواصل معي عبر المنصات الاجتماعية.',

        responseLabel:
          'وقت الرد',

        responseValue:
          'عادة خلال 24 ساعة',

        locationLabel:
          'الموقع',

        locationValue:
          'مصر · متاح للعمل عن بعد'
      };
    }

    return {
      kicker: 'Get in touch',

      titleStart:
        'Have a project in mind?',

      titleAccent:
        'Let’s turn it into a real product.',

      description:
        'Whether you need a dashboard, e-commerce platform, internal management system, or a complete full-stack application, reach out to discuss your requirements.',

      availability:
        'Available for selected freelance projects',

      cardTitle:
        'Let’s discuss your next web project.',

      cardDescription:
        'Tell me about your idea, the problem you want to solve, and the features you need. We can define the right technical solution using Angular and ASP.NET Core.',

      whatsapp:
        'Start on WhatsApp',

      email:
        'Send an Email',

      phoneLabel:
        'Phone',

      phoneDescription:
        'Call or contact through WhatsApp',

      emailLabel:
        'Email',

      emailDescription:
        'For projects and professional opportunities',

      profilesLabel:
        'Professional profiles',

      profilesDescription:
        'Connect with me on social platforms.',

      responseLabel:
        'Response time',

      responseValue:
        'Usually within 24 hours',

      locationLabel:
        'Location',

      locationValue:
        'Egypt · Available remotely'
    };
  });
}
