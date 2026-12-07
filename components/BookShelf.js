'use client';

import { useState, useEffect } from 'react';
import BookCard from '@/components/BookCard';
import BookForm from '@/components/BookForm';

const genres = [
  { key: 'all', label: '전체' },
  { key: 'novel', label: '📖 소설' },
  { key: 'essay', label: '✍️ 에세이' },
  { key: 'it', label: '💻 IT' },
  { key: 'poem', label: '🌸 시' },
];

const STORAGE_KEY = 'my-bookshelf';

export default function BookShelf({ books: initialBooks }) {
  // 책 목록 state: 저장된 값이 있으면 불러오고, 없으면 data/books.js로 시작
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialBooks;
  });
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('all');

  // books가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  function toggleRead(id) {
    setBooks(books.map((book) =>
      book.id === id ? { ...book, isRead: !book.isRead } : book
    ));
  }

  function changeRating(id, rating) {
    setBooks(books.map((book) => (book.id === id ? { ...book, rating } : book)));
  }

  function addBook(newBook) {
    setBooks([
      ...books,
      { ...newBook, id: Date.now(), rating: 0, isRead: false, isBest: false },
    ]);
  }

  function removeBook(id) {
    setBooks(books.filter((book) => book.id !== id));
  }

  // 파생 데이터: books state로부터 계산
  const readCount = books.filter((book) => book.isRead).length;
  const percent = books.length ? Math.round((readCount / books.length) * 100) : 0;
  const topBooks = books.filter((book) => book.rating === 5);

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

      {topBooks.length > 0 && (
        <p className="notice">
          ⭐ 별점 5점 추천: {topBooks.map((book) => book.title).join(', ')}
        </p>
      )}

      <BookForm onAddBook={addBook} />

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
              isCustom={!initialBooks.some((b) => b.id === book.id)}
              onToggleRead={toggleRead}
              onChangeRating={changeRating}
              onRemove={removeBook}
            />
          ))}
        </div>
      )}
    </section>
  );
}
