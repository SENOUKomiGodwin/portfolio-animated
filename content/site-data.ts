export interface Project {
  slug: string;
  title: string;
  image: string;
  category: "web" | "desktop";
  description: string;
  features: string[];
  stack: string[];
  type?: string;
  demo: string | null;
  code: string;
  note?: string;
}

export interface SiteData {
  fullName: string;
  brand: string;
  role: string;
  url: string;
  location: string;
  availability: string;
  email: string;
  emailSubject: string;
  emailBody: string;
  github: string;
  linkedin: string | null;
  whatsapp: string;
  whatsappMessage: string;
  skills: {
    languages: string[];
    frameworks: string[];
    databases: string[];
    tools: string[];
  };
  projects: Project[];
  bio: string;
}

export const siteData: SiteData = {
  fullName: "SENOU Komi Godwin",
  brand: "Win_ner</>",
  role: "Fullstack Developer",
  url: "https://portfolio-animated-seven.vercel.app",
  location: "Lomé, Togo",
  availability: "Disponible pour des missions freelance et des opportunités à temps plein.",
  email: "godwinsenou@icloud.com",
  emailSubject: "Contact depuis votre portfolio",
  emailBody: "Bonjour Godwin,\n\n",
  github: "https://github.com/SENOUKomiGodwin",
  linkedin: "https://www.linkedin.com/in/komi-godwin-senou",
  whatsapp: "22897836468",
  whatsappMessage: "Bonjour Godwin, je vous contacte depuis votre portfolio.",
  skills: {
    languages: ["Python", "JavaScript", "TypeScript", "HTML", "CSS"],
    frameworks: ["Laravel", "React", "Next.js", "NestJS", "Tailwind CSS", "Bootstrap", "Flutter", "PySide6"],
    databases: ["MySQL", "PostgreSQL", "SQLite", "Prisma"],
    tools: ["Git", "GitHub", "VS Code", "Docker", "Figma"],
  },
  projects: [
    {
      slug: "agritogo",
      title: "Agritogo",
      image: "/projects/agritogo.jpg",
      category: "web",
      description: "Site vitrine pour une initiative de promotion des produits agricoles togolais : présentation de l'organisation, catalogue de produits locaux (transformés, céréales, tubercules, condiments), actualités du secteur et formulaire de contact.",
      features: ["Mode sombre", "Formulaire de contact connecté à Formspree", "Site responsive"],
      stack: ["HTML5", "CSS3", "JavaScript", "Formspree"],
      type: "Projet réalisé à partir d'un brief",
      demo: "https://get-agri-togo.vercel.app/",
      code: "https://github.com/SENOUKomiGodwin/brief_AgriTogo",
    },
    {
      slug: "edupaie",
      title: "EduPaie",
      image: "/projects/edupaie.jpg",
      category: "desktop",
      description: "Application desktop de gestion des paiements scolaires pour les petites écoles : enregistrement des élèves et de leurs paiements, calcul automatique du solde restant dû, génération de reçus numérotés. Devise : Franc CFA (FCFA).",
      features: ["Architecture en 3 couches séparées : données, services, interface", "Tests inclus", "Script de remplissage de la base", "Documentation utilisateur", "Installeur Windows"],
      stack: ["Python", "PySide6", "SQLite"],
      demo: null,
      code: "https://github.com/SENOUKomiGodwin/Edupaie",
    },
    {
      slug: "bidapp",
      title: "Bidè",
      image: "/projects/bide.jpg",
      category: "web",
      description: "Application web de services de proximité, avec des pages pressing, lavage auto, entretien, suivi de commande et une interface d'administration.",
      features: [],
      stack: ["HTML", "CSS", "JavaScript"],
      type: "Contribution à un projet d'équipe (fork)",
      demo: "https://bide-new.vercel.app/",
      code: "https://github.com/SENOUKomiGodwin/bid--app",
      note: "Scrum master au sein de l’équipe.",
    },
    {
      slug: "immobill",
      title: "Immobill",
      image: "/projects/immobill.jpg",
      category: "web",
      description: "Gestion locative pour propriétaires : biens, locataires, baux, loyers et quittances, dépenses, relances des impayés et bilans.",
      features: ["Biens, locataires et baux", "Loyers et quittances", "Dépenses et bilans", "Relances des impayés"],
      stack: ["React", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Docker"],
      demo: null,
      code: "https://github.com/SENOUKomiGodwin/immobill",
    },
  ],
  bio: "Développeur fullstack basé à Lomé, au Togo, je conçois et développe des applications web, mobile et desktop, de l’interface utilisateur jusqu’à la base de données. J’accorde une attention particulière à la qualité du code, à la clarté des interfaces et à la performance. Rigoureux et autonome, je m’attache à livrer des solutions fiables, maintenables et adaptées aux besoins réels des utilisateurs. Ouvert aux opportunités et aux collaborations, je suis disponible pour de nouveaux projets.",
};
