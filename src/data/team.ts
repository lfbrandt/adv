import { publishedRoutes, type TeamProfileRoute } from "@/data/publishedRoutes";

export type TeamMember = Readonly<{
  number: string;
  name: string;
  role: string;
  oab: string;
  areas: readonly string[];
  summary: string;
  href?: TeamProfileRoute;
}>;

export const teamMembers: readonly TeamMember[] = [
  {
    number: "01",
    name: "Luis Guilherme Brandt Goetzke",
    role: "Advogado Sócio Gestor",
    oab: "OAB/PR 69.118",
    areas: [
      "Gestão Estratégica",
      "Direito Civil",
      "Direito Empresarial, Startups e Inovação",
      "Direito Desportivo",
    ],
    summary:
      "É sócio fundador e responsável pela gestão estratégica e administrativa do escritório. Atua nas áreas de Direito Civil com ênfase em inventários e sucessões, Direito Empresarial para Startups e Direito Desportivo, integrando prática jurídica, planejamento e inovação.",
    href: publishedRoutes.teamMembers["01"],
  },
  {
    number: "02",
    name: "Ana Carolina de Almeida Goetzke",
    role: "Advogada Sócia Administradora",
    oab: "OAB/PR 70.101",
    areas: [
      "Gestão Administrativa e Financeira",
      "Direito do Trabalho",
      "Direito Previdenciário",
    ],
    summary:
      "É sócia fundadora, responsável pela área trabalhista e gestão administrativa/financeira do escritório. Atua predominantemente em Direito do Trabalho, com ênfase em perícias técnicas de insalubridade e periculosidade. Atua também no Direito Previdenciário com experiência em contencioso, gestão jurídica e empresarial.",
    href: publishedRoutes.teamMembers["02"],
  },
  {
    number: "03",
    name: "André Henrique de Moura Vidolin",
    role: "Advogado Sócio — Contencioso e Consultivo",
    oab: "OAB/PR 117.147",
    areas: [
      "Direito Civil e Família",
      "Direito do Trabalho",
      "Direito Eleitoral",
      "Direito Administrativo",
    ],
    summary:
      "É sócio fundador, atuando na advocacia judicial e extrajudicial em diferentes frentes, com destaque para Direito Civil com ênfase em Direito de Família e Consumidor, Direito do Trabalho, Direito Administrativo e Direito Eleitoral.",
    href: publishedRoutes.teamMembers["03"],
  },
];
