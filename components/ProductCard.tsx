'use client';

import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/lib/store';
import { motion } from 'framer-motion';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  inStock: boolean;
  category?: string;
  customizable?: boolean;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  description,
  inStock,
  category,
  customizable
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem({ id, name, price, image });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2 flex flex-col gap-2">
            {customizable && (
              <Badge className="bg-amber-500 hover:bg-amber-600">
                Personnalisable
              </Badge>
            )}
            {category && (
              <Badge className="bg-blue-600">
                {category}
              </Badge>
            )}
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">{name}</h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{description}</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-blue-600">
              {price.toLocaleString()} CFA
            </span>
            {inStock ? (
              <Badge variant="outline" className="text-green-600 border-green-600">
                En stock
              </Badge>
            ) : (
              <Badge variant="outline" className="text-red-600 border-red-600">
                Rupture
              </Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button
            onClick={handleAddToCart}
            disabled={!inStock}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Ajouter au panier
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
