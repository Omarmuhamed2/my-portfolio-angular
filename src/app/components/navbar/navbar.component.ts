import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isMenuOpen = false;
  activeSection = 'hero';

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  setActive(section: string) {
    this.activeSection = section;
    this.isMenuOpen = false;
  }
}
