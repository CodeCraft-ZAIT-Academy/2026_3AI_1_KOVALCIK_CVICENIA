import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { BookCard } from '../book-card/book-card';
import { Book } from '../../book';
import { BookService } from '../../book.service';
import { BookFilterPipe } from '../../book-filter-pipe';

@Component({
  selector: 'app-book-list',
  imports: [
    BookCard,
    BookFilterPipe,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonToggleModule
  ],
  providers: [BookFilterPipe],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList {

  private bookService = inject(BookService);
  private bookFilter = inject(BookFilterPipe);
  readonly books = this.bookService.books;
  readonly loading = this.bookService.loading;
  readonly loadError = this.bookService.loadError;

  readonly totalBooks = computed(() => this.books().length);

  readonly searchText = signal('');
  readonly availability = signal('all');
  readonly sortBy = signal('none');
  readonly favoritesOnly = signal(false);

  readonly visibleBooks = computed(() =>
    this.bookFilter.transform(
      this.bookService.getSortedBooks(this.sortBy()),
      this.searchText(),
      this.availability(),
      this.favoritesOnly()
    )
  );

  clearSearch(): void {
    this.searchText.set('');
    this.firstPage();
  }

  resetFilters(): void {
    this.searchText.set('');
    this.availability.set('all');
    this.sortBy.set('none');
    this.favoritesOnly.set(false);
    this.firstPage();
  }

  toggleFavoritesOnly(): void {
    this.favoritesOnly.update(v => !v);
    this.firstPage();
  }

  borrow(book: Book): void {
    if (!this.bookService.borrowBook(book.id)) {
      alert('Knihu teraz nie je možné vypožičať.');
    }
  }

  giveBack(book: Book): void {
    this.bookService.returnBook(book.id);
  }

  toggleFavorite(book: Book): void {
    this.bookService.toggleFavorite(book.id);
  }

  readonly currentPage = signal(1);
  readonly pageSize = signal(5);
  readonly pageSizes = [5, 10, 20];

  readonly pageCount = computed(() =>
    Math.max(1, Math.ceil(this.visibleBooks().length / this.pageSize()))
  );
  readonly firstShown = computed(() =>
    (this.currentPage() - 1) * this.pageSize() + 1
  );
  readonly lastShown = computed(() =>
    Math.min(this.currentPage() * this.pageSize(), this.visibleBooks().length)
  );
  readonly pages = computed(() =>
    Array.from({ length: this.pageCount() }, (_, i) => i + 1)
  );
  readonly pagedBooks = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.visibleBooks().slice(start, start + this.pageSize());
  });

  firstPage(): void { this.currentPage.set(1); }
  lastPage(): void { this.currentPage.set(this.pageCount()); }
  previousPage(): void {
    this.currentPage.update(p => Math.max(1, p - 1));
  }
  nextPage(): void {
    this.currentPage.update(p => Math.min(this.pageCount(), p + 1));
  }
  goToPage(page: number): void {
    this.currentPage.set(Math.max(1, Math.min(page, this.pageCount())));
  }
  setPageSize(size: number): void {
    this.pageSize.set(size);
    this.firstPage();
  }
}
