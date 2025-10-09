'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Truck, Ship, Plane, Package, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { serviceDetails } from '@/lib/mock-data';

export default function TransportPage() {
  const { transport } = serviceDetails;

  const icons = {
    'Transport Terrestre': Truck,
    'Transport Maritime': Ship,
    'Transport Aérien': Plane,
    'Services Logistiques': Package
  };

  return (
    <div className="min-h-screen">
      <section className="relative py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <Truck className="h-12 w-12" />
              <h1 className="text-5xl font-bold">
                {transport.title}
              </h1>
            </div>
            <p className="text-xl text-blue-100">
              Solutions complètes de transport terrestre, maritime et aérien avec gestion logistique intégrée
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos Services de Transport
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Solutions adaptées à tous vos besoins de transport et logistique
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {transport.services.map((service, index) => {
              const Icon = icons[service.name as keyof typeof icons] || Package;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-xl transition-all">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.name}</h3>
                          <p className="text-gray-600 leading-relaxed">{service.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos Avantages
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'Maîtrise complète de la chaîne logistique',
              'Suivi en temps réel de vos marchandises',
              'Optimisation des coûts et délais',
              'Réseau de partenaires internationaux',
              'Équipe expérimentée et réactive',
              'Solutions sur mesure adaptées'
            ].map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <span className="text-gray-700 text-lg">{advantage}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">
              Besoin de Transport ?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Demandez un devis gratuit et bénéficiez de notre expertise en transport et logistique
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                Demander un devis
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
