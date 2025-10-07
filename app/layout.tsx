import './globals.css';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: 'TLBP SAS - Trade Logistics and Business Partners',
  description: 'Votre partenaire de confiance pour le commerce, la logistique, l\'agroalimentaire, le BTP et bien plus au Togo et en Afrique de l\'Ouest.',
  keywords: 'commerce, logistique, import-export, agroalimentaire, BTP, élevage, aquaculture, Togo',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster />
      </body>
    </html>
  );
}
