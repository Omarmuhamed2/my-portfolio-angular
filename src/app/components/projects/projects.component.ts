import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type ProjectType =
  | 'Client Project'
  | 'Personal Project'
  | 'Professional Experience';

type ProjectStatus =
  | 'Live'
  | 'Production'
  | 'Academic'
  | 'Confidential';

interface Project {
  title: string;
  description: string;
  tech: string[];
  type: ProjectType;
  role: string;
  year: string;
  status: ProjectStatus;
  featured: boolean;
  image?: string;
  link?: string;
  github?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  readonly projects: Project[] = [
    {
      title: 'WhiteLight E-commerce Store',
      description:
        'A production e-commerce platform developed for a real client, featuring a responsive product catalog, shopping cart, checkout workflow, and backend integration.',
      tech: ['Angular', 'ASP.NET Core', 'SQL Server'],
      type: 'Client Project',
      role: 'Full-Stack Developer',
      year: '2025',
      status: 'Production',
      featured: true,
      image: 'assets/whitelight.PNG',
      link: 'https://whitelightstore.com/'
    },
    {
      title: 'Abdullah AS Real Estate',
      description:
        'A responsive real estate platform for browsing property listings in Istanbul, built with Angular and Firebase with fast navigation and a mobile-friendly interface.',
      tech: [
        'Angular',
        'Firebase',
        'Firestore',
        'Firebase Auth',
        'Firebase Storage'
      ],
      type: 'Client Project',
      role: 'Frontend Developer',
      year: '2025',
      status: 'Live',
      featured: true,
      image: 'assets/realstate1.PNG',
      link: 'https://realstate-phi-smoky.vercel.app'
    },
    {
      title: 'Internal Business Systems',
      description:
        'Contributing to internal business applications involving role-based dashboards, workflows, data-management tools, REST APIs, and integrations with existing systems.',
      tech: ['Angular', 'ASP.NET Core', 'REST APIs', 'SQL Server'],
      type: 'Professional Experience',
      role: 'Full-Stack Developer',
      year: '2025',
      status: 'Confidential',
      featured: false
    },
    {
      title: 'Camera-Based Attendance System',
      description:
        'A graduation project that uses scheduled camera capture to record classroom attendance automatically through a web application operating on a local network.',
      tech: ['Web Application', 'Camera Integration', 'Automation'],
      type: 'Personal Project',
      role: 'Graduation Project Developer',
      year: '2023',
      status: 'Academic',
      featured: false
    }
  ];

  get featuredProjects(): Project[] {
    return this.projects.filter(project => project.featured);
  }

  get additionalProjects(): Project[] {
    return this.projects.filter(project => !project.featured);
  }

  getProjectTypeClass(type: ProjectType): string {
    switch (type) {
      case 'Client Project':
        return 'client-project';

      case 'Professional Experience':
        return 'professional-project';

      case 'Personal Project':
        return 'personal-project';

      default:
        return '';
    }
  }

  getStatusClass(status: ProjectStatus): string {
    return `status-${status.toLowerCase()}`;
  }
}
