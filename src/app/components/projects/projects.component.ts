import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  tech: string[];
  type: 'Client Project' | 'Personal Project' | 'Experience';
  role: string;
  year: string;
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
 projects: Project[] = [
  {
    title: 'WhiteLight Store (Production)',
    description:
      'Real-world e-commerce store with product catalog, cart, checkout flow and responsive UI. Built and deployed for a live client.',
    tech: ['Angular', '.NET Core', 'SQL Server'],
    type: 'Client Project',
    role: 'Full-Stack Developer',
    year: '2025',
    link: 'https://whitelightstore.com/'
  },
  {
  title: 'Abdullah AS Real Estate (Client Website)',
  description:
    'Client real estate website for listings in Istanbul, Turkey. Built with Angular and Firebase (Firestore/Auth/Storage) with responsive UI and clean, fast navigation.',
  tech: ['Angular', 'Firebase', 'Firestore', 'Firebase Auth', 'Firebase Storage'],
  type: 'Client Project',
  role: 'Frontend Developer',
  year: '2025',
  link: 'https://abdullahasrealstate.netlify.app/'
},

  {
    title: 'Camera-based Attendance System',
    description:
      'Graduation project: web-based attendance system using a camera to capture presence every 15 minutes and log attendance automatically on a local network.',
    tech: ['Web App', 'Camera Integration', 'Automation'],
    type: 'Personal Project',
    role: 'Graduation Project – Developer',
    year: '2023'
  },
  {
    title: 'Real Estate Listing Prototype',
    description:
      'Early prototype for a real estate web application with property listings and basic filters. Built as a local-only demo; code and deployment are no longer available, but it reflects my early experience with building data-driven UIs.',
    tech: ['Web App', 'Listing UI', 'Filters'],
    type: 'Personal Project',
    role: 'Frontend Developer',
    year: '2023'
  },
  {
    title: 'Internal Business Systems (Confidential)',
    description:
      'Part of an internal team working on dashboards, workflows, and tools for process automation. Project details are confidential, but work includes complex UI, APIs, and integrations.',
    tech: ['Angular', '.NET Core', 'REST APIs', 'SQL Server'],
    type: 'Experience',
    role: 'Full-Stack Developer (Company)',
    year: '2025'
  }
];

}
