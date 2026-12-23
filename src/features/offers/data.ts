
import type { Offer, ApplicantTab } from "./types";

// DONNÉES DES OFFRES PREMIÈRE MAQUETTE
export const offers: Offer[] = [
  {
    id: 1,
    title: "Conception de site web",
    image: "/images/offre1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
  {
    id: 2,
    title: "Conception de site web",
    image: "/images/offre2.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
  {
    id: 3,
    title: "Conception de site web",
    image: "/images/offre3.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
  {
    id: 4,
    title: "Conception de site web",
    image: "/images/offre4.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
  {
    id: 5,
    title: "Conception de site web",
    image: "/images/offre5.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Developpement mobile",
    ],
    minBudget: 30000,
    maxBudget: 60000,
    deadline: "15 Janvier 2023",
    availableTasks: 3,
  },
];

// ==========================================
// DONNÉES DE LA DEUXIÈME MAQUETTE
// ==========================================

// Description des postulants
const applicantDescription =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.";

// Liste des postulants

const applicants = [
  {
    id: 1,
    name: "DASILVA Elene",
    image: "/images/offre1.png",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 65,
    description: applicantDescription,
  },
  {
    id: 2,
    name: "DOMINGO Fulgence",
    image: "/images/postulant2.png",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 45,
    description: applicantDescription,
  },
  {
    id: 3,
    name: "AZIFAN Rose",
    image: "/images/postulant3.png",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 15,
    description: applicantDescription,
  },
  {
    id: 4,
    name: "TAKO Bernice",
    image: "/images/postulant4.png",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 65,
    description: applicantDescription,
  },
  {
    id: 5,
    name: "HESSANON Jim",
    image: "/images/postulant5.png",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 65,
    description: applicantDescription,
  },
  {
    id: 6,
    name: "DASILVA Elene",
    image: "/images/postulant6.png",
    expertise: "Expert en cybersécurité",
    rating: 4.0,
    reviews: 54,
    score: 65,
    description: applicantDescription,
  },
];



// Description des tâches
const taskDescription =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...";

// Onglets des spécialités et leurs données
export const applicantTabs: ApplicantTab[] = [
  {
    id: "backend",
    label: "Back-End Developer",
    task: {
      title: "Conception de site web",
      image: "/images/conception-site-web.png",
      description: taskDescription,
      skills: [
        "Web Design",
        "Java",
        "Marketing",
        "DevOps",
        "Developpement mobile",
      ],
      minBudget: 30000,
      maxBudget: 60000,
      deadline: "15 Janvier 2023",
    },
    applicants,
  },
  {
    id: "devops",
    label: "Maintenance DevOps",
    task: {
      title: "Maintenance DevOps",
      description: taskDescription,
      skills: [
        "Web Design",
        "Java",
        "Marketing",
        "DevOps",
        "Developpement mobile",
      ],
      minBudget: 30000,
      maxBudget: 60000,
      deadline: "15 Janvier 2023",
    },
    applicants,
  },
  {
    id: "frontend",
    label: "Front-End Developer",
    task: {
      title: "Front-End Developer",
      description: taskDescription,
      skills: [
        "Web Design",
        "Java",
        "Marketing",
        "DevOps",
        "Developpement mobile",
      ],
      minBudget: 30000,
      maxBudget: 60000,
      deadline: "15 Janvier 2023",
    },
    applicants,
  },
];
