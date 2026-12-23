
import type {
  Collaborator,
  CollaboratorStat,
  Review,
  Experience,
  Education,
} from "./types";

export const collaborator: Collaborator = {
  id: 1,
  name: "HESSANON Jim",
  expertise: "Expert en cybersécurité",
  email: "Jimhessanon@gmail.com",
  phone: "+229 61000000",
  quizScore: 65,
};

export const collaboratorStats: CollaboratorStat[] = [
  { id: 1, label: "Tâches réalisées", value: 45 },
  { id: 2, label: "Recommandations", value: 45 },
  { id: 3, label: "Heures de travail", value: 45 },
];

export const reviews: Review[] = [
  {
    id: 1,
    author: "GADO Renée",
    role: "Expert en cybersécurité",
    rating: 4,
    date: "Aujourd'hui, 09:27",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue adipiscing at magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.",
  },
  {
    id: 2,
    author: "ADAMA Traoré",
    role: "DG de la banque TANG",
    rating: 3,
    date: "Aujourd'hui, 09:27",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue adipiscing at magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.",
  },
  {
    id: 3,
    author: "AISSATOU Tama",
    role: "Assistante clientèle",
    rating: 4,
    date: "Aujourd'hui, 09:27",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue adipiscing at magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.",
  },
  {
    id: 4,
    author: "ADAMA Traoré",
    role: "DG de la banque TANG",
    rating: 3,
    date: "Aujourd'hui, 09:27",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue adipiscing at magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.",
  },
];

export const experiences: Experience[] = [
  {
    id: 1,
    company: "JFRH Enterprise",
    position: "Expert en cybersécurité",
    period: "Septembre 2017 - Aujourd'hui",
  },
  {
    id: 2,
    company: "JFRH Enterprise",
    position: "Expert en cybersécurité",
    period: "Septembre 2017 - Aujourd'hui",
  },
  {
    id: 3,
    company: "JFRH Enterprise",
    position: "Expert en cybersécurité",
    period: "Septembre 2017 - Aujourd'hui",
  },
];

export const education: Education[] = [
  {
    id: 1,
    institution: "Ecole polytechnique d'abomey Calavi",
    degree: "Diplome d'ingenieur informatique",
    period: "Septembre 2017 - Aujourd'hui",
  },
  {
    id: 2,
    institution: "Ecole secondaire les rois",
    degree: "Obtention du Baccalaureat",
    period: "Septembre 2017 - Aujourd'hui",
  },
  {
    id: 3,
    institution: "JFRH Enterprise",
    degree: "Expert en cybersécurité",
    period: "Septembre 2017 - Aujourd'hui",
  },
];
