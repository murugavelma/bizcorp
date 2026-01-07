import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class Contact {
  steps = [
    {
      id: 1,
      title: 'Share Requirements',
      description: 'Tell us about your project goals, timeline, and expectations.'
    },
    {
      id: 2,
      title: 'We Review & Discuss',
      description: 'We analyze your needs and reach out to clarify details.'
    },
    {
      id: 3,
      title: 'Clear Next Steps',
      description: 'You receive a realistic plan, scope, and next actions.'
    }
  ];
  isSubmitting = false;
  isSuccess = false;
  
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);

  contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['',[Validators.required, Validators.email]],
    message: ['', Validators.required],
  });

  constructor() {}

  submit() {
    this.isSubmitting = true;
  
    setTimeout(() => {
      this.isSubmitting = false;
      this.isSuccess = true;
      this.contactForm.reset();
  
      this.snackBar.open(
        'Message sent successfully',
        'Close',
        { duration: 3000 }
      );
    }, 1200);

}
}
