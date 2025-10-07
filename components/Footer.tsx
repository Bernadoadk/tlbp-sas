'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguageStore } from '@/lib/store';
import { translations } from '@/lib/mock-data';

export default function Footer() {
  const { language } = useLanguageStore();
  const t = translations[language].footer;

  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                T
              </div>
              <span className="font-bold text-xl">TLBP SAS</span>
            </div>
            <p className="text-blue-100 text-sm mb-4">
              {t.description}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-300 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-300 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-300 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-300 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">{t.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-blue-100 hover:text-white transition-colors">
                  {translations[language].nav.home}
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-blue-100 hover:text-white transition-colors">
                  {translations[language].nav.services}
                </Link>
              </li>
              <li>
                <Link href="/commerce" className="text-blue-100 hover:text-white transition-colors">
                  {translations[language].nav.ecommerce}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-blue-100 hover:text-white transition-colors">
                  {translations[language].nav.blog}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">{t.services}</h3>
            <ul className="space-y-2 text-blue-100 text-sm">
              <li>Commerce & E-commerce</li>
              <li>Export - Import</li>
              <li>Transport & Logistique</li>
              <li>Agroalimentaire</li>
              <li>BTP</li>
              <li>Élevage & Aquaculture</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">{t.contact}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-300 flex-shrink-0 mt-0.5" />
                <span className="text-blue-100 text-sm">
                  Lomé, Togo<br />Boulevard du 13 Janvier
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-300 flex-shrink-0" />
                <span className="text-blue-100 text-sm">+228 XX XX XX XX</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-300 flex-shrink-0" />
                <span className="text-blue-100 text-sm">contact@tlbp-sas.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-700 mt-8 pt-8 text-center text-blue-200 text-sm">
          <p>&copy; 2025 TLBP SAS. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
