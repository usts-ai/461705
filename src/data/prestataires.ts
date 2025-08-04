export interface Prestataire {
  id: string;
  nom: string;
  categorie: string;
  description: string;
  rating: number;
  premium: boolean;
  featured: boolean;
  image: string;
  location: string;
  contact: {
    email: string;
    telephone: string;
  };
  services: string[];
}

export const prestataires: Prestataire[] = [
  {
    id: "1",
    nom: "EventPro Solutions",
    categorie: "Organisateur d'événements",
    description: "Organisation d'événements professionnels et corporatifs avec une expertise reconnue dans le secteur depuis plus de 10 ans.",
    rating: 4.8,
    premium: true,
    featured: true,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    location: "Paris",
    contact: {
      email: "contact@eventpro.fr",
      telephone: "01 23 45 67 89"
    },
    services: ["Conférences", "Séminaires", "Lancements de produits"]
  },
  {
    id: "2",
    nom: "Sound & Light Paris",
    categorie: "Sonorisation et Éclairage",
    description: "Solutions complètes de sonorisation et d'éclairage pour tous types d'événements, du petit rassemblement au grand festival.",
    rating: 4.6,
    premium: true,
    featured: false,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    location: "Île-de-France",
    contact: {
      email: "info@soundlight.fr",
      telephone: "01 34 56 78 90"
    },
    services: ["Sonorisation", "Éclairage", "Effets spéciaux"]
  },
  {
    id: "3",
    nom: "Traiteur Élégance",
    categorie: "Traiteur",
    description: "Service de traiteur haut de gamme pour événements privés et professionnels avec une cuisine raffinée et créative.",
    rating: 4.9,
    premium: true,
    featured: true,
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    location: "Lyon",
    contact: {
      email: "contact@traiteur-elegance.fr",
      telephone: "04 56 78 90 12"
    },
    services: ["Cocktails", "Repas assis", "Buffets"]
  },
  {
    id: "4",
    nom: "PhotoMasters",
    categorie: "Photographie",
    description: "Équipe de photographes professionnels spécialisés dans la couverture d'événements de toutes tailles.",
    rating: 4.7,
    premium: false,
    featured: false,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    location: "Marseille",
    contact: {
      email: "info@photomasters.fr",
      telephone: "04 91 23 45 67"
    },
    services: ["Photographie", "Vidéographie", "Montage"]
  },
  {
    id: "5",
    nom: "DécoEvent",
    categorie: "Décoration",
    description: "Création d'ambiances uniques et personnalisées pour vos événements, avec une attention particulière aux détails.",
    rating: 4.5,
    premium: false,
    featured: false,
    image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    location: "Bordeaux",
    contact: {
      email: "contact@decoevent.fr",
      telephone: "05 56 78 90 12"
    },
    services: ["Décoration florale", "Scénographie", "Location de mobilier"]
  },
  {
    id: "6",
    nom: "AnimFun",
    categorie: "Animation",
    description: "Animations originales et interactives pour tous types d'événements, des mariages aux séminaires d'entreprise.",
    rating: 4.4,
    premium: false,
    featured: true,
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    location: "Toulouse",
    contact: {
      email: "info@animfun.fr",
      telephone: "05 61 23 45 67"
    },
    services: ["DJ", "Animations interactives", "Spectacles"]
  }
];

export const categories = [
  "Tous",
  "Organisateur d'événements",
  "Sonorisation et Éclairage",
  "Traiteur",
  "Photographie",
  "Décoration",
  "Animation",
  "Lieu de réception",
  "Transport"
];

export const pricingPlans = [
  {
    id: "basic",
    name: "Basique",
    price: "19,99€",
    period: "/mois",
    features: [
      "Fiche prestataire simple",
      "Visibilité standard",
      "Jusqu'à 5 photos",
      "Support par email"
    ]
  },
  {
    id: "premium",
    name: "Premium",
    price: "39,99€",
    period: "/mois",
    features: [
      "Fiche prestataire détaillée",
      "Meilleur classement",
      "Jusqu'à 15 photos",
      "Badge Premium",
      "Support prioritaire"
    ],
    popular: true
  },
  {
    id: "business",
    name: "Business",
    price: "69,99€",
    period: "/mois",
    features: [
      "Fiche prestataire complète",
      "Classement en tête de liste",
      "Photos illimitées",
      "Badge Featured",
      "Support dédié 7j/7",
      "Statistiques de visites"
    ]
  }
];

export const testimonials = [
  {
    id: "1",
    name: "Sophie Leroux",
    role: "Organisatrice de mariages",
    content: "Depuis que j'ai rejoint cet annuaire, mon activité a augmenté de 40%. Une visibilité incroyable et des clients qualifiés !",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "2",
    name: "Thomas Dubois",
    role: "DJ & Animateur",
    content: "L'interface client est intuitive et le système d'abonnement très flexible. Je recommande à tous les professionnels de l'événementiel.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "3",
    name: "Julie Martin",
    role: "Traiteur",
    content: "Excellente plateforme qui m'a permis de développer ma clientèle d'entreprise. Le retour sur investissement est largement positif.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  }
];
