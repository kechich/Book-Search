import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookSearch } from './book-search/book-search';

@Component({
  selector: 'app-root',
  imports: [BookSearch],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('BookSearApi');
}
