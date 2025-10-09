'use client';

import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      className="fixed bottom-6 right-6 z-50"
    >
      <a
        href="https://wa.me/228XXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
      >
        <button
          className="inline-flex items-center justify-center rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-xl transition-all"
        >
          <FaWhatsapp className="h-7 w-7 text-white" />
        </button>
      </a>
    </motion.div>
  );
}

