import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/hooks/use-auth';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { PageTransition } from '@/components/ui/page-transitions';

export const metadata: Metadata = {
  title: 'ISRA - Islamic Service & Research Association',
  description:
    'ISRA is a comprehensive institutional web platform for one of Kerala\u2019s most prominent Islamic educational organizations.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body">
        <AuthProvider>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
