import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'vietnamese'] });

export const metadata = {
  title: 'Lucky Spin - Quay Thưởng',
  description: 'Ứng dụng quay thưởng may mắn với 42 người tham gia và 10 giải thưởng',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className={inter.className}>{children}</body>
    </html>
  );
}