import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Header } from './core/header/header.component';
import { Footer } from './core/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [ Header, RouterModule, Footer],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class App {
  protected readonly title = signal('business');
}
