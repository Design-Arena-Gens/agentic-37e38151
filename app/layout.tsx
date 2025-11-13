import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Emotional Farewell ? 9:16 Illustration',
  description:
    'Pixar-style emotional glow: child farewells a parrot in flight by a window; pastel sky, soft lighting.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: '#f1e9ff',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
