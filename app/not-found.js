import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h1>😢 페이지를 찾을 수 없습니다</h1>
      <p>주소가 잘못되었거나 없는 책입니다.</p>
      <Link href="/" className="back">← 책장으로 돌아가기</Link>
    </main>
  );
}
