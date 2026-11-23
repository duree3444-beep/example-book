'use client';

import { useState } from 'react';
import BookCard from '@/components/BookCard';

const genres = [
  { key: 'all', label: '전체' },
  { key: 'novel', label: '📖 소설' },
  { key: 'essay', label: '✍️ 에세이' },
  { key: 'it', label: '💻 IT' },
  { key: 'poem', label: '🌸 시' },
];

export default function BookShelf({ books: initialBooks, children }) {
  // 읽음 여부를 통계와 카드가 함께 쓰도록, 책 목록 state를 여기(공통 부모)에 둔다
  const [books, setBooks] = useState(initialBooks);
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('all');

  const toggleRead = (id) => {
    setBooks(books.map((book) =>
      book.id === id ? { ...book, isRead: !book.isRead } : book
    ));
  };

  // 파생 데이터: books state로부터 계산
  const readCount = books.filter((book) => book.isRead).length;
  const percent = Math.round((readCount / books.length) * 100);

  const filtered = books
    .filter((book) => genre === 'all' || book.genre === genre)
    .filter((book) => book.title.includes(keyword.trim()));

  return (
    <section>
      <div className="stats">
        <div className="stat">전체 <b>{books.length}</b>권</div>
        <div className="stat">다 읽은 책 <b>{readCount}</b>권</div>
        <div className="stat">독서 진행률 <b>{percent}</b>%</div>
      </div>
      <div className="bar">
        <div style={{ width: `${percent}%` }} />
      </div>

      {children}

      <input
        className="search"
        type="text"
        placeholder="책 제목을 입력하세요"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {genres.map((g) => (
          <button
            key={g.key}
            className={genre === g.key ? 'tab active' : 'tab'}
            onClick={() => setGenre(g.key)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <p>검색 결과 {filtered.length}권</p>

      {filtered.length === 0 ? (
        <p className="empty">조건에 맞는 책이 없습니다.</p>
      ) : (
        <div className="book-grid">
          {filtered.map((book) => (
            <BookCard
              key={book.id}
              {...book}
              onToggle={() => toggleRead(book.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
