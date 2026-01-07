import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { WorkStep } from '../../models/how-we-work.model';
import { CaseStudy } from '../../models/case-study.model';
import { MatDialog } from '@angular/material/dialog';
import { CaseStudyDialog } from '../../shared/case-study-dialog/case-study-dialog.component';

@Component({
  selector: 'app-about',
  imports: [MatIconModule, RouterModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class About {
  steps:WorkStep[] = [
    {
      id: 1,
      title: 'Understand',
      icon: 'search',
      description:
        'We start by understanding business goals, users, and technical requirements.'
    },
    {
      id: 2,
      title: 'Design',
      icon: 'design_services',
      description:
        'We design clean, intuitive, and user-focused interfaces.'
    },
    {
      id: 3,
      title: 'Build',
      icon: 'code',
      description:
        'We develop scalable and maintainable applications using modern frameworks.'
    },
    {
      id: 4,
      title: 'Test',
      icon: 'bug_report',
      description:
        'We thoroughly test for performance, usability, and reliability.'
    },
    {
      id: 5,
      title: 'Deliver',
      icon: 'rocket_launch',
      description:
        'We deploy, monitor, and continuously improve the solution.'
    }
  ];
  caseStudies: CaseStudy[] = [
    {
      title: 'Business Website for a Consulting Firm',
      context: 'A small consulting firm needed a modern web presence to showcase their services and improve credibility.',
      problem:
        'Their existing website was outdated, not mobile-friendly, and difficult to maintain.',
      solution:
        'We built a responsive Angular single-page application with a clean UI, clear navigation, and scalable component structure.',
      tech: ['Angular', 'Angular Material', 'Responsive Design', 'Lazy Loading'],
      outcome:
        'The new website provides a professional online presence and is easy to extend as the business grows.'
    },
    {
      title: 'Internal Admin Dashboard',
      context: 'An internal team needed a dashboard to manage and visualize operational data.',
      problem:
        'Data was spread across multiple tools, making it hard to track and manage efficiently.',
      solution:
        'We designed a modular dashboard layout with reusable components and clear data visualization patterns.',
      tech: ['Angular', 'RxJS', 'Component Architecture'],
      outcome:
        'The dashboard improved internal workflows and reduced manual effort.'
    }
  ];
  
  private dialog = inject(MatDialog);
  activeStep = this.steps[0];

  selectStep(step: any) {
    this.activeStep = step;
  }

  openCaseStudy(caseStudy: any) {
    this.dialog.open(CaseStudyDialog, {
      data: caseStudy,
      width: '700px',
      maxWidth: '90vw'
    });
  }
}
