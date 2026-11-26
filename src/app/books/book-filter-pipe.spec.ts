import { BookFilterPipe } from './book-filter-pipe';
import { Book } from './book';

describe('BookFilterPipe', () => {
  const pipe = new BookFilterPipe();
  const books: Book[] = [
    { id: 1, title: 'Hobit', author: 'J. R. R. Tolkien', year: 1937, available: true, genre: 'Fantasy', rating: 5, pages: 310, favorite: true },
    { id: 2, title: '1984', author: 'George Orwell', year: 1949, available: false, genre: 'Dystopia', rating: 5, pages: 328, favorite: false },
    { id: 3, title: 'Malý princ', author: 'Antoine de Saint-Exupéry', year: 1943, available: true, genre: 'Fiction', rating: 4, pages: 96, favorite: false }
  ];

  const ids = (result: Book[]) => result.map(book => book.id);

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('returns all books without filters', () => {
    expect(ids(pipe.transform(books))).toEqual([1, 2, 3]);
  });

  it('searches in title and author, ignoring case and spaces', () => {
    expect(ids(pipe.transform(books, 'hobit'))).toEqual([1]);
    expect(ids(pipe.transform(books, '  ORWELL '))).toEqual([2]);
  });

  it('filters by availability and favorites', () => {
    expect(ids(pipe.transform(books, '', 'available'))).toEqual([1, 3]);
    expect(ids(pipe.transform(books, '', 'borrowed'))).toEqual([2]);
    expect(ids(pipe.transform(books, '', 'all', true))).toEqual([1]);
  });
});
