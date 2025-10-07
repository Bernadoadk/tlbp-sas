export const products = [
  {
    id: 1,
    name: "Gari de Qualité Premium",
    category: "agroalimentaire",
    price: 25000,
    image: "https://images.pexels.com/photos/5864245/pexels-photo-5864245.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Gari traditionnel transformé selon les normes d'hygiène internationales",
    inStock: true
  },
  {
    id: 2,
    name: "Concentré de Tomate 500g",
    category: "agroalimentaire",
    price: 3500,
    image: "https://images.pexels.com/photos/5966630/pexels-photo-5966630.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Concentré de tomate local, sans conservateurs artificiels",
    inStock: true
  },
  {
    id: 3,
    name: "Piment Séché en Poudre",
    category: "agroalimentaire",
    price: 2000,
    image: "https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Piment séché et broyé, idéal pour vos préparations culinaires",
    inStock: true
  },
  {
    id: 4,
    name: "Huile de Palme Bio 5L",
    category: "agroalimentaire",
    price: 15000,
    image: "https://images.pexels.com/photos/4110256/pexels-photo-4110256.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Huile de palme rouge naturelle, riche en vitamine A",
    inStock: true
  },
  {
    id: 5,
    name: "Riz Parfumé 25kg",
    category: "commerce",
    price: 18000,
    image: "https://images.pexels.com/photos/1393382/pexels-photo-1393382.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Riz importé de qualité supérieure",
    inStock: true
  },
  {
    id: 6,
    name: "Farine de Blé 50kg",
    category: "commerce",
    price: 22000,
    image: "https://images.pexels.com/photos/2247179/pexels-photo-2247179.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Farine de blé type 55 pour boulangerie",
    inStock: true
  },
  {
    id: 7,
    name: "Poisson Frais (Tilapia)",
    category: "elevage",
    price: 4500,
    image: "https://images.pexels.com/photos/1430307/pexels-photo-1430307.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Tilapia frais d'élevage, poids moyen 800g",
    inStock: true
  },
  {
    id: 8,
    name: "Poulets de Chair (par kg)",
    category: "elevage",
    price: 3200,
    image: "https://images.pexels.com/photos/1843718/pexels-photo-1843718.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Poulets élevés en conditions optimales",
    inStock: true
  }
];

export const services = [
  {
    id: 1,
    icon: "ShoppingCart",
    title: "Commerce & E-commerce",
    description: "Vente en ligne et distribution de produits variés sur le marché local et international",
    link: "/commerce"
  },
  {
    id: 2,
    icon: "Ship",
    title: "Export - Import",
    description: "Gestion complète de vos opérations d'import-export avec nos partenaires internationaux",
    link: "/export-import"
  },
  {
    id: 3,
    icon: "Truck",
    title: "Transport & Logistique",
    description: "Solutions de transport terrestre, maritime et aérien adaptées à vos besoins",
    link: "/transport"
  },
  {
    id: 4,
    icon: "Wheat",
    title: "Agroalimentaire",
    description: "Transformation et commercialisation de produits agricoles de qualité",
    link: "/agroalimentaire"
  },
  {
    id: 5,
    icon: "HardHat",
    title: "BTP",
    description: "Génie civil, construction d'infrastructures et réalisation de projets immobiliers",
    link: "/btp"
  },
  {
    id: 6,
    icon: "Fish",
    title: "Élevage & Aquaculture",
    description: "Production de poissons, volailles et autres animaux d'élevage",
    link: "/elevage"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Amadou Diallo",
    company: "ABC Distribution",
    text: "TLBP SAS a transformé notre chaîne d'approvisionnement. Service impeccable et professionnalisme remarquable.",
    rating: 5
  },
  {
    id: 2,
    name: "Marie Koffi",
    company: "Resto Le Palmier",
    text: "Des produits agroalimentaires de qualité exceptionnelle. Livraison toujours à temps.",
    rating: 5
  },
  {
    id: 3,
    name: "Jean-Claude Mensah",
    company: "Constructions Modernes",
    text: "Partenaire fiable pour nos projets BTP. Expertise et réactivité au rendez-vous.",
    rating: 5
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "L'essor de l'agroalimentaire en Afrique de l'Ouest",
    excerpt: "Découvrez comment le secteur agroalimentaire transforme l'économie régionale...",
    image: "https://images.pexels.com/photos/2132171/pexels-photo-2132171.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Agroalimentaire",
    date: "2025-09-15",
    author: "Dr. Kofi Mensah"
  },
  {
    id: 2,
    title: "Optimiser sa chaîne logistique en 2025",
    excerpt: "Les meilleures pratiques pour une logistique efficace et rentable...",
    image: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Logistique",
    date: "2025-09-20",
    author: "Aïcha Traoré"
  },
  {
    id: 3,
    title: "L'aquaculture durable au Togo",
    excerpt: "Comment développer une production aquacole respectueuse de l'environnement...",
    image: "https://images.pexels.com/photos/3662630/pexels-photo-3662630.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Élevage",
    date: "2025-10-01",
    author: "Emmanuel Addo"
  }
];

export const partners = [
  "DHL Global",
  "Maersk Line",
  "SGS International",
  "Bureau Veritas",
  "CMA CGM",
  "MSC Mediterranean"
];

export const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      ecommerce: "E-commerce",
      contact: "Contact",
      blog: "Blog"
    },
    hero: {
      title: "Trade Logistics and Business Partners",
      subtitle: "Votre partenaire de confiance pour le commerce, la logistique et bien plus",
      cta1: "Nos Services",
      cta2: "Demander un Devis"
    },
    services: {
      title: "Nos Domaines d'Expertise",
      subtitle: "Des solutions complètes pour tous vos besoins commerciaux et logistiques"
    },
    about: {
      title: "À Propos de TLBP SAS",
      description: "TLBP SAS est une entreprise togolaise multi-sectorielle spécialisée dans le commerce général, l'import-export, le transport, l'agroalimentaire, le BTP, l'élevage et la représentation commerciale."
    },
    contact: {
      title: "Contactez-nous",
      name: "Nom complet",
      email: "Email",
      phone: "Téléphone",
      message: "Message",
      send: "Envoyer"
    },
    footer: {
      description: "Votre partenaire de confiance pour le commerce et la logistique en Afrique de l'Ouest",
      quickLinks: "Liens Rapides",
      services: "Nos Services",
      contact: "Contact"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      ecommerce: "E-commerce",
      contact: "Contact",
      blog: "Blog"
    },
    hero: {
      title: "Trade Logistics and Business Partners",
      subtitle: "Your trusted partner for trade, logistics and more",
      cta1: "Our Services",
      cta2: "Request a Quote"
    },
    services: {
      title: "Our Areas of Expertise",
      subtitle: "Complete solutions for all your commercial and logistics needs"
    },
    about: {
      title: "About TLBP SAS",
      description: "TLBP SAS is a multi-sector Togolese company specializing in general trade, import-export, transport, agribusiness, construction, livestock farming and commercial representation."
    },
    contact: {
      title: "Contact Us",
      name: "Full Name",
      email: "Email",
      phone: "Phone",
      message: "Message",
      send: "Send"
    },
    footer: {
      description: "Your trusted partner for trade and logistics in West Africa",
      quickLinks: "Quick Links",
      services: "Our Services",
      contact: "Contact"
    }
  }
};
