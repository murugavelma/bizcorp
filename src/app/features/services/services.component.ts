import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Service } from '../../models/service.model';
import { MatDialog } from '@angular/material/dialog';
import { ServiceDialog } from '../../shared/service-dialog/service-dialog.component';

@Component({
  selector: 'app-services',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class Services {
  services: Service[] = [
    {
      id: 1,
      title: 'Web Application Development',
      summary: 'Scalable, maintainable web applications using modern frameworks.',
      description:
        'We build performant and scalable web applications tailored to business needs, focusing on clean architecture and long-term maintainability.',
      deliverables: [
        'Responsive UI',
        'Component-based architecture',
        'Routing & lazy loading',
        'Performance optimization'
      ],
      tech: ['Angular', 'TypeScript', 'Angular Material', 'RxJS']
    },
    {
      id: 2,
      title: 'UI / UX Design',
      summary: 'Clean, intuitive interfaces focused on user experience.',
      description:
        'We design user interfaces that are simple, accessible, and aligned with business goals.',
      deliverables: [
        'Wireframes & layouts',
        'Design system alignment',
        'Accessibility considerations',
        'Usability-focused flows'
      ],
      tech: ['Material Design', 'Responsive Design', 'Accessibility']
    },
    {
      id: 3,
      title: 'Maintenance & Support',
      summary: 'Ongoing improvements, fixes, and performance monitoring.',
      description:
        'We provide reliable maintenance to ensure applications remain secure, fast, and up to date.',
      deliverables: [
        'Bug fixes',
        'Performance tuning',
        'Dependency updates',
        'Feature enhancements'
      ],
      tech: ['Angular', 'Performance Audits', 'Code Reviews']
    }
  ];
  private dialog = inject(MatDialog);

  openService(service: Service) {
    this.dialog.open(ServiceDialog, {
      data: service,
      width: '700px',
      maxWidth: '90vw'
    });
  }
}
