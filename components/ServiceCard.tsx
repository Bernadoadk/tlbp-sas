'use client';

import Link from 'next/link';
import { ArrowRight, ShoppingCart, Ship, Truck, Wheat, HardHat, Fish } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  link: string;
}

const iconMap: Record<string, any> = {
  ShoppingCart,
  Ship,
  Truck,
  Wheat,
  HardHat,
  Fish
};

export default function ServiceCard({ icon, title, description, link }: ServiceCardProps) {
  const Icon = iconMap[icon] || ShoppingCart;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10 }}
    >
      <Card className="h-full hover:shadow-xl transition-all duration-300 border-t-4 border-t-blue-600">
        <CardContent className="p-6">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <Icon className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
          <Link href={link}>
            <Button variant="ghost" className="group text-blue-600 hover:text-blue-700 px-0">
              En savoir plus
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
