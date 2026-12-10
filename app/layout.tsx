import type { Metadata } from 'next';
import './globals.scss';
export const metadata: Metadata = {
  title: 'Playground Appeal | BPS Society',
  description:
    'Support Bowdon Preparatory School Parents’ Society’s playground appeal.',
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
