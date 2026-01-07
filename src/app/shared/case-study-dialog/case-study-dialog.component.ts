import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-case-study-dialog',
  imports: [MatDialogModule, MatIconModule ],
  templateUrl: './case-study-dialog.component.html',
  styleUrl: './case-study-dialog.component.scss',
})
export class CaseStudyDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}
