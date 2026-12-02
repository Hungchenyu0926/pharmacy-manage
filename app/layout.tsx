import type { Metadata } from 'next';
import { Noto_Sans_TC } from 'next/font/google';
import './globals.css';

const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-noto',
  preload: false,
});

export const metadata: Metadata = {
  title: '藥局管理系統',
  description: '藥局慢箋提醒與用藥安全評估平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW" className={notoSansTC.variable}>
      {/* 側邊欄在 app/(admin)/layout.tsx；民眾衛教單頁（app/handout）不顯示側邊欄 */}
      <body>{children}</body>
    </html>
  );
}
