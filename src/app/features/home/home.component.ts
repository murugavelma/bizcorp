import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [MatButtonModule, MatCardModule, MatIconModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class Home {
  services = [
    {
      icon: 'code',
      title: 'Web Application Development',
      description:
        'Building scalable, high-performance web applications using modern frameworks.'
    },
    {
      icon: 'design_services',
      title: 'UI / UX Design',
      description:
        'Designing intuitive and user-friendly interfaces focused on user experience.'
    },
    {
      icon: 'support_agent',
      title: 'Maintenance & Support',
      description:
        'Providing ongoing support, updates, and performance optimization.'
    }
  ];
}
