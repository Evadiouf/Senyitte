export interface Project {
  slug: string;
  title: string;
  status: "cours" | "fait";
  gradient?: string;
  summary: string;
  detail: string;
}

export const projects: Project[] = [
  {
    slug: "robot-assistance-prehospitaliere",
    title: "Robot d'assistance pré-hospitalière",
    status: "cours",
    summary:
      "Robot autonome de prise de constantes vitales et de pré-diagnostic, pensé pour les zones à faible accès aux soins.",
    detail:
      "Robot autonome capable de mesurer les constantes vitales et d'assister un premier pré-diagnostic dans les zones à faible accès aux soins. Interface dédiée pour le personnel soignant et les patients.",
  },
  {
    slug: "vision-ordinateur-embarquee",
    title: "Vision par ordinateur embarquée",
    status: "cours",
    gradient: "linear-gradient(135deg, #B4502A, #7c351b)",
    summary:
      "Intégration de modules de computer vision pour l'inspection et la reconnaissance en temps réel.",
    detail:
      "Étude et intégration de modules de computer vision pour l'inspection automatisée et la reconnaissance d'objets en temps réel sur systèmes embarqués.",
  },
  {
    slug: "formation-robotique-codage-ia",
    title: "Formation Robotique, Codage & IA",
    status: "fait",
    gradient: "linear-gradient(135deg, #6b5a3f, #3a3120)",
    summary:
      "Cycle de formation pratique en robotique, fabrication numérique et intelligence artificielle.",
    detail:
      "Cycle de formation pratique en robotique, codage, fabrication numérique et intelligence artificielle, à destination de jeunes passionnés de technologie.",
  },
];

export const projetsEnCours = projects.filter((p) => p.status === "cours");
export const projetsRealises = projects.filter((p) => p.status === "fait");
