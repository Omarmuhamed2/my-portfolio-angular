import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillItem {
  name: string;
  core?: boolean;
}

interface SkillCategory {
  title: string;
  shortName: string;
  description: string;
  usage: string;
  skills: SkillItem[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  readonly skillCategories: SkillCategory[] = [
    {
      title: 'Frontend Development',
      shortName: 'FE',
      description:
        'Responsive, maintainable, and user-focused web interfaces.',
      usage:
        'Dashboards, e-commerce interfaces, admin panels, forms, and responsive web applications.',
      skills: [
        { name: 'Angular', core: true },
        { name: 'TypeScript', core: true },
        { name: 'RxJS', core: true },
        { name: 'Angular Routing' },
        { name: 'Reactive Forms' },
        { name: 'HTTP Client' },
        { name: 'Route Guards' },
        { name: 'HTML5' },
        { name: 'SCSS' },
        { name: 'Responsive Design' }
      ]
    },
    {
      title: 'Backend Engineering',
      shortName: 'BE',
      description:
        'Secure APIs, authentication, integrations, and business logic.',
      usage:
        'REST APIs, authentication systems, role-based access, application services, and backend integrations.',
      skills: [
        { name: 'ASP.NET Core', core: true },
        { name: 'C#', core: true },
        { name: 'RESTful APIs', core: true },
        { name: 'Entity Framework Core', core: true },
        { name: 'JWT Authentication' },
        { name: 'Role-Based Authorization' },
        { name: 'LINQ' },
        { name: 'Dependency Injection' },
        { name: 'Swagger' }
      ]
    },
    {
      title: 'Database & Data',
      shortName: 'DB',
      description:
        'Structured data storage and reliable application data access.',
      usage:
        'Relational database design, application data management, reporting, filtering, and backend persistence.',
      skills: [
        { name: 'SQL Server', core: true },
        { name: 'Database Design', core: true },
        { name: 'Relational Databases' },
        { name: 'Entity Relationships' },
        { name: 'SQL Queries' },
        { name: 'Migrations' },
        { name: 'MySQL' }
      ]
    },
    {
      title: 'Tools & Workflow',
      shortName: 'TL',
      description:
        'Development, debugging, API testing, and collaboration tools.',
      usage:
        'Source control, API testing, debugging, interface planning, and daily development workflow.',
      skills: [
        { name: 'Git', core: true },
        { name: 'GitHub', core: true },
        { name: 'Postman', core: true },
        { name: 'Visual Studio' },
        { name: 'Visual Studio Code' },
        { name: 'Swagger' },
        { name: 'Figma' },
        { name: 'Firebase' }
      ]
    }
  ];
}

