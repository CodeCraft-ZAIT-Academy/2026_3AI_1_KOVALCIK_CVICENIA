import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BookDetail } from '../book-detail/book-detail';
import { BookService } from '../../book.service';
import { getGenreColor } from '../../genre-colors';

@Component({
  selector: 'app-book-page',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule, BookDetail],
  templateUrl: './book-page.html',
  styleUrl: './book-page.css'
})
export class BookPage {
  private bookService = inject(BookService);
  readonly loading = this.bookService.loading;
  readonly loadError = this.bookService.loadError;

  id = input.required<string>();

  readonly book = computed(() => this.bookService.getBookById(Number(this.id())));

  borrow(id: number): void {
    if (!this.bookService.borrowBook(id)) {
      alert('Knihu teraz nie je možné vypožičať.');
    }
  }

  giveBack(id: number): void {
    this.bookService.returnBook(id);
  }

  toggleFavorite(id: number): void {
    this.bookService.toggleFavorite(id);
  }

  genreColor(genre: string): string {
    return getGenreColor(genre);
  }
}
