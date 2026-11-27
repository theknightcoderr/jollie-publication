import type { Book } from '@/types';
import { BookCard } from './BookCard';
import { StaggerGroup, StaggerItem } from '@/components/shared/Motion';

interface BookGridProps {
  books: Book[];
}

export function BookGrid({ books }: BookGridProps) {
  return (
    <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {books.map((book, idx) => (
        <StaggerItem key={book.id}>
          <BookCard book={book} index={idx} />
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}