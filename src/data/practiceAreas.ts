import {
  publishedRoutes,
  type PracticeAreaRoute,
} from "@/data/publishedRoutes";

export type PracticeArea = Readonly<{
  number: string;
  title: string;
  description: string;
  href?: PracticeAreaRoute;
}>;

export const practiceAreas: readonly PracticeArea[] = [
  {
    number: "01",
    title: "Trabalhista",
    description:
      "Atuação consultiva, preventiva e contenciosa nas relações de trabalho, incluindo demandas judiciais, acidentes e doenças ocupacionais e estruturação trabalhista de startups e negócios inovadores.",
    href: publishedRoutes.practiceAreas["01"],
  },
  {
    number: "02",
    title: "Previdenciário",
    description:
      "Planejamento previdenciário, concessão e revisão de benefícios, benefícios assistenciais, demandas relacionadas à incapacidade e atuação administrativa e judicial.",
    href: publishedRoutes.practiceAreas["02"],
  },
  {
    number: "03",
    title: "Civil",
    description:
      "Assessoria preventiva, família, inventários e sucessões, planejamento patrimonial, questões bancárias e de consumo, responsabilidade civil, posse e propriedade.",
    href: publishedRoutes.practiceAreas["03"],
  },
  {
    number: "04",
    title: "Empresarial, Startups e Inovação",
    description:
      "Estruturação societária, governança, contratos, fomento à inovação, relações com o Poder Público e suporte à adequação regulatória e certificação de produtos.",
    href: publishedRoutes.practiceAreas["04"],
  },
  {
    number: "05",
    title: "Desportivo",
    description:
      "Assessoria a clubes, SAFs e agentes do esporte em estruturação institucional, contratos, direitos de imagem, governança e conflitos trabalhistas, cíveis e disciplinares.",
    href: publishedRoutes.practiceAreas["05"],
  },
  {
    number: "06",
    title: "Eleitoral e Partidário",
    description:
      "Consultoria preventiva, organização partidária, registro de candidaturas, prestação de contas e atuação no contencioso eleitoral.",
    href: publishedRoutes.practiceAreas["06"],
  },
];