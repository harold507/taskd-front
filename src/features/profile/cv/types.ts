export interface Experience {
  id: number;
  name: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  activity: string;
}

export interface Competence {
  id: number;
  name: string;
  function: string;
}

export interface CV {
  function: string;
  biography: string;
  experiences: Experience[];
  competences: Competence[];
}