'use client';

import dynamic from 'next/dynamic';

// localStorage는 브라우저에만 있으므로 BookShelf는 서버 렌더링에서 제외한다
const BookShelf = dynamic(() => import('@/components/BookShelf'), {
  ssr: false,
  loading: () => <p>책장을 불러오는 중...</p>,
});

export default function BookShelfNoSSR({ books }) {
  return <BookShelf books={books} />;
}
