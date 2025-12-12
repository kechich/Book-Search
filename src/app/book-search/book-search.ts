import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService, BookVolumeInfo } from '../services/book';

@Component({
  selector: 'app-book-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './book-search.html',
  styleUrl: './book-search.css',
})
export class BookSearch {
  query = signal('');
  books = signal<BookVolumeInfo[]>([]);
  
  error = signal('');

  constructor(private bookService: BookService) {}

  onSearch() {
    this.error.set('');
    this.books.set([]);

    const q = this.query().trim();
    if (!q) return;

    

    this.bookService.searchByTitleWord(q).subscribe({
      next: books => {
        this.books.set(books);
        
      },
      error: () => {
        this.error.set('Could not load books.');
        
      }
    });
  };

  highlightParts(text: string): string[] {
  const term = this.query().trim();
  if (!term) return [text];

  const regex = new RegExp(`(${term})`, 'ig');
  return text.split(regex).filter(part => part.length > 0);
}

isMatch(part: string): boolean {
  const term = this.query().trim();
  return !!term && part.toLowerCase() === term.toLowerCase();
}

  
}

