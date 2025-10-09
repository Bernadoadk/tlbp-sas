'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { HardHat, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { serviceDetails } from '@/lib/mock-data';

export default function BTPPage() {
  const { btp } = serviceDetails;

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
              <HardHat className="h-12 w-12" />
              <h1 className="text-5xl font-bold">
                {btp.title}
              </h1>
            </div>
            <p className="text-xl text-blue-100">
              Construction, travaux publics, fourniture de matériaux et gestion de projets immobiliers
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
              Nos Services BTP
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              De la conception à la réalisation de vos projets
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {btp.services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                      <p className="text-gray-700 text-lg leading-relaxed">{service}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
              Nos Atouts
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expertise Technique',
                description: 'Équipe qualifiée et expérimentée dans tous les domaines du BTP'
              },
              {
                title: 'Qualité Garantie',
                description: 'Respect des normes et standards de construction'
              },
              {
                title: 'Délais Respectés',
                description: 'Gestion rigoureuse des plannings et échéances'
              },
              {
                title: 'Matériaux de Qualité',
                description: 'Approvisionnement via nos canaux d\'import fiables'
              },
              {
                title: 'Suivi de Projet',
                description: 'Accompagnement de A à Z avec reporting régulier'
              },
              {
                title: 'Prix Compétitifs',
                description: 'Optimisation des coûts grâce à notre logistique intégrée'
              }
            ].map((atout, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{atout.title}</h3>
                    <p className="text-gray-600">{atout.description}</p>
                  </CardContent>
                </Card>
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
              Un Projet de Construction ?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Discutons de votre projet et découvrez comment nous pouvons vous accompagner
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
