import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Course {
  title: string;
  organization: string;
  date: string;
  description: string;
  skills: string[];
  type: 'Certificate' | 'Self-Learning';
  featured?: boolean;
  certificateUrl?: string;
}

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.scss']
})
export class CoursesComponent {
  courses: Course[] = [
    {
      title: 'PHP Full-Stack Development',
      organization: 'CLS Learning Solutions',
      date: 'Dec 2023 – Mar 2024',
      description:
        'Completed structured full-stack training covering responsive frontend development, relational database design, server-side development, and Laravel fundamentals.',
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
      type: 'Certificate',
      featured: true

      // Add your real certificate file later:
      // certificateUrl: 'assets/certificates/php-full-stack-certificate.pdf'
    },
    {
      title: 'Angular Frontend Development',
      organization: 'Self-Directed Learning & Practical Projects',
      date: '2025 – Present',
      description:
        'Continuous practical learning focused on building maintainable Angular applications, reusable interfaces, API integrations, authentication flows, and responsive business dashboards.',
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
      type: 'Self-Learning'
    }
  ];
}
