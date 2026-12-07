'use client';

import { useState } from 'react';

export default function BookForm({ onAddBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('novel');

  function handleSubmit(e) {
    e.preventDefault(); // 새로고침되는 기본 동작 막기
    if (!title.trim()) return;

    onAddBook({ title: title.trim(), author: author.trim(), genre });
    setTitle('');
    setAuthor('');
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="저자"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="novel">소설</option>
        <option value="essay">에세이</option>
        <option value="it">IT</option>
        <option value="poem">시</option>
      </select>
      <button type="submit" disabled={!title.trim()}>추가</button>
    </form>
  );
}
