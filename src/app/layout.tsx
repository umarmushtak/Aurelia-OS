import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aurelia OS | AI Sales Operating System',
  description: 'A premium AI sales operating system for modern revenue teams.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
