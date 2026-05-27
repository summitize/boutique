import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SessionProvider from '@/components/providers/SessionProvider';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'Vastrika Boutique - Premium Ethnic Fashion',
  description:
    'Shop elegant ethnic wear for women and kids. Traditional Indian fashion with modern style. Premium quality at affordable prices.',
  keywords:
    'ethnic wear, Punjabi suits, kurtis, kids clothing, Indian fashion, boutique',
  openGraph: {
    title: 'Vastrika Boutique',
    description: 'Premium ethnic fashion for every occasion',
    url: 'https://vastrika-boutique.com',
    siteName: 'Vastrika Boutique',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1631379878181-8c2d6f5cb06f?w=1200&h=630',
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SessionProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SessionProvider>
        <Analytics />
      </body>
    </html>
  );
}
