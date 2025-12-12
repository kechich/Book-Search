import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';



export interface BookVolumeInfo {
  title: string;
  authors?: string[];
  publishedDate?: string;
}

interface GoogleBooksResponse {
  items?: { id: string; volumeInfo: BookVolumeInfo }[];
}

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private http = inject(HttpClient);
  private apiUrl = 'https://www.googleapis.com/books/v1/volumes';

  searchByTitleWord(word: string): Observable<BookVolumeInfo[]> {
    const q = `intitle:${encodeURIComponent(word)}`;
    return this.http
      .get<GoogleBooksResponse>(`${this.apiUrl}?q=${q}`)
      .pipe(map(res => (res.items ?? []).map(i => i.volumeInfo)));
  }
}
