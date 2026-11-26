import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BookService } from './book.service';
import { BookApiService } from './book-api.service';
import { Book } from './book';

describe('BookService', () => {
  const books: Book[] = [
    { id: 1, title: 'Hobit', author: 'J. R. R. Tolkien', year: 1937, available: true, genre: 'Fantasy', rating: 5, pages: 310, favorite: false },
    { id: 2, title: '1984', author: 'George Orwell', year: 1949, available: false, genre: 'Dystopia', rating: 5, pages: 328, favorite: false }
  ];

  function createService(): BookService {
    TestBed.configureTestingModule({
      providers: [
        { provide: BookApiService, useValue: { getBooks: () => of(books) } }
      ]
    });
    return TestBed.inject(BookService);
  }

  const favoriteIds = (service: BookService) =>
    service.books().filter(book => book.favorite).map(book => book.id);

  beforeEach(() => localStorage.clear());

  it('should be created', () => {
    expect(createService()).toBeTruthy();
  });

  it('loads books from the API service', () => {
    const service = createService();
    expect(service.loading()).toBe(false);
    expect(service.books().map(book => book.id)).toEqual([1, 2]);
  });

  it('marks favorites saved in localStorage after loading', () => {
    localStorage.setItem('favoriteBookIds', '[2]');
    expect(favoriteIds(createService())).toEqual([2]);
  });

  it('saves favorite ids when a favorite is toggled', () => {
    const service = createService();
    service.toggleFavorite(1);
    expect(localStorage.getItem('favoriteBookIds')).toBe('[1]');
    service.toggleFavorite(1);
    expect(localStorage.getItem('favoriteBookIds')).toBe('[]');
  });

  it('ignores a broken saved value', () => {
    localStorage.setItem('favoriteBookIds', 'abc');
    expect(favoriteIds(createService())).toEqual([]);
  });
});
