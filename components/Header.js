import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">📚 나의 책장</Link>
      <nav>
        <Link href="/">책장</Link>
        <Link href="/api/books" prefetch={false}>도서 API</Link>
      </nav>
    </header>
  );
}
