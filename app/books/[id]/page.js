import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import books from '@/data/books';

const genreLabels = { novel: '📖 소설', essay: '✍️ 에세이', it: '💻 IT', poem: '🌸 시' };

const findBook = (id) => books.find((book) => book.id === Number(id));

// 빌드할 때 미리 만들어 둘 주소 목록
export function generateStaticParams() {
  return books.map((book) => ({ id: String(book.id) }));
}

// 책마다 다른 탭 제목
export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = findBook(id);
  return { title: book ? book.title : '없는 책' };
}

export default function BookDetailPage({ params }) {
  return (
    <main>
      <Link href="/" className="back">← 책장으로</Link>
      <Suspense fallback={<p>불러오는 중...</p>}>
        <BookDetail params={params} />
      </Suspense>
    </main>
  );
}

async function BookDetail({ params }) {
  const { id } = await params;
  const book = findBook(id);

  if (!book) notFound();

  return (
    <article className="detail">
      <p className="author">{genreLabels[book.genre]}</p>
      <h1>{book.title}</h1>
      <p className="author">{book.author}</p>
      <p className="stars">{'★'.repeat(book.rating) + '☆'.repeat(5 - book.rating)}</p>
      <p>{book.desc}</p>
    </article>
  );
}
