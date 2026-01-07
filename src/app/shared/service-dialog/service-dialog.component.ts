import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Service } from '../../models/service.model';

@Component({
  selector: 'app-service-dialog',
  imports: [MatDialogModule, MatIconModule ],
  templateUrl: './service-dialog.component.html',
  styleUrl: './service-dialog.component.scss',
})
export class ServiceDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: Service) {}

}
