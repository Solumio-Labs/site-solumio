export type Founder = {
  id: string;
  name: string;
  role?: string;
  bio?: string;
  skills: string[];
  projects: string[];
  education?: string;
  links: { label: string; href: string }[];
  portrait?: string;
};

// Os dados pessoais permanecem pendentes até validação pelos próprios fundadores.
export const founders: Founder[] = [
  { id: "fundador-01", name: "Fundador 01", skills: [], projects: [], links: [] },
  { id: "fundador-02", name: "Fundador 02", skills: [], projects: [], links: [] },
  { id: "fundador-03", name: "Fundador 03", skills: [], projects: [], links: [] },
  { id: "fundador-04", name: "Fundador 04", skills: [], projects: [], links: [] },
];
