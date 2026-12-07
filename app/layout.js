import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: { default: '나의 책장', template: '%s | 나의 책장' },
  description: 'React 입문 미니 프로젝트',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
