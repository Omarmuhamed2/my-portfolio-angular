import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  frontendSkills = ['Angular', 'TypeScript', 'RxJS', 'HTML', 'SCSS'];
  backendSkills = ['.NET Core', 'C#', 'REST APIs', 'Entity Framework'];
  tools = ['Git', 'Postman', 'SQL Server', 'Visual Studio Code', 'Figma'];
}
