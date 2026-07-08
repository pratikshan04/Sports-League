import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Footer } from '../pages/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterModule, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('sports-league');
}
