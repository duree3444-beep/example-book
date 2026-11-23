import books from '@/data/books';
import BookShelf from '@/components/BookShelf';

export default function Home() {
  const topBooks = books.filter((book) => book.rating === 5);

  return (
    <main>
      <h1>📚 나의 책장</h1>

      {/* 통계는 읽음 state와 함께 바뀌어야 하므로 BookShelf(Client) 안에서 계산 */}
      <BookShelf books={books}>
        {topBooks.length > 0 && (
          <p className="notice">
            ⭐ 별점 5점 추천: {topBooks.map((book) => book.title).join(', ')}
          </p>
        )}
      </BookShelf>
    </main>
  );
}
