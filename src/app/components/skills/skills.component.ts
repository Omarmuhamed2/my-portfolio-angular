import {
  Component
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  LanguageService
} from '../../core/services/language.service';

interface SkillItem {
  name: string;
  core?: boolean;
}

interface SkillCategory {
  titleKey: string;
  descriptionKey: string;
  usageKey: string;
  shortName: string;
  skills: SkillItem[];
}

interface WorkflowStep {
  number: string;
  labelKey: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  selectedCategoryIndex = 0;

  readonly workflowSteps:
    WorkflowStep[] = [
    {
      number: '01',
      labelKey:
        'skills.workflowOne'
    },
    {
      number: '02',
      labelKey:
        'skills.workflowTwo'
    },
    {
      number: '03',
      labelKey:
        'skills.workflowThree'
    },
    {
      number: '04',
      labelKey:
        'skills.workflowFour'
    },
    {
      number: '05',
      labelKey:
        'skills.workflowFive'
    }
  ];

  readonly skillCategories:
    SkillCategory[] = [
    {
      titleKey:
        'skills.frontendTitle',

      shortName: 'FE',

      descriptionKey:
        'skills.frontendDescription',

      usageKey:
        'skills.frontendUsage',

      skills: [
        {
          name: 'Angular',
          core: true
        },
        {
          name: 'TypeScript',
          core: true
        },
        {
          name: 'RxJS',
          core: true
        },
        {
          name: 'Angular Routing'
        },
        {
          name: 'Reactive Forms'
        },
        {
          name: 'HTTP Client'
        },
        {
          name: 'Route Guards'
        },
        {
          name: 'HTML5'
        },
        {
          name: 'SCSS'
        },
        {
          name: 'Responsive Design'
        }
      ]
    },

    {
      titleKey:
        'skills.backendTitle',

      shortName: 'BE',

      descriptionKey:
        'skills.backendDescription',

      usageKey:
        'skills.backendUsage',

      skills: [
        {
          name: 'ASP.NET Core',
          core: true
        },
        {
          name: 'C#',
          core: true
        },
        {
          name: 'RESTful APIs',
          core: true
        },
        {
          name: 'Entity Framework Core',
          core: true
        },
        {
          name: 'JWT Authentication'
        },
        {
          name: 'Role-Based Authorization'
        },
        {
          name: 'LINQ'
        },
        {
          name: 'Dependency Injection'
        },
        {
          name: 'Swagger'
        }
      ]
    },

    {
      titleKey:
        'skills.databaseTitle',

      shortName: 'DB',

      descriptionKey:
        'skills.databaseDescription',

      usageKey:
        'skills.databaseUsage',

      skills: [
        {
          name: 'SQL Server',
          core: true
        },
        {
          name: 'Database Design',
          core: true
        },
        {
          name: 'Relational Databases'
        },
        {
          name: 'Entity Relationships'
        },
        {
          name: 'SQL Queries'
        },
        {
          name: 'Migrations'
        },
        {
          name: 'MySQL'
        }
      ]
    },

    {
      titleKey:
        'skills.toolsTitle',

      shortName: 'TL',

      descriptionKey:
        'skills.toolsDescription',

      usageKey:
        'skills.toolsUsage',

      skills: [
        {
          name: 'Git',
          core: true
        },
        {
          name: 'GitHub',
          core: true
        },
        {
          name: 'Postman',
          core: true
        },
        {
          name: 'Visual Studio'
        },
        {
          name: 'Visual Studio Code'
        },
        {
          name: 'Swagger'
        },
        {
          name: 'Figma'
        },
        {
          name: 'Firebase'
        }
      ]
    }
  ];

  constructor(
    readonly languageService:
      LanguageService
  ) {}

  get selectedCategory():
    SkillCategory {
    return this.skillCategories[
      this.selectedCategoryIndex
    ];
  }

  selectCategory(
    index: number
  ): void {
    this.selectedCategoryIndex =
      index;
  }

  trackBySkillName(
    index: number,
    skill: SkillItem
  ): string {
    return skill.name;
  }
}
