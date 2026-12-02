import type { Metadata } from 'next';
import { Fraunces, Outfit } from 'next/font/google';
import { IdiomaProvider } from '@/components/gallery/Idioma';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Estatuas Vivas - San Lorenzo',
  description: 'Descubrí la historia viva de San Lorenzo. Escaneá el QR de cada estatua y conocé su legado.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${fraunces.variable} ${outfit.variable}`}>
      <body><IdiomaProvider>{children}</IdiomaProvider></body>
    </html>
  );
}
