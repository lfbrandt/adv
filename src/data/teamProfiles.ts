import { teamMembers } from "@/data/team";
import {
  getPublishedRouteSlug,
  publishedRoutes,
} from "@/data/publishedRoutes";

export type EducationItem = Readonly<{
  year: string;
  description: string;
}>;

export type TeamProfile = Readonly<{
  slug: string;
  name: string;
  role: string;
  oab: string;
  phone?: string;
  phoneHref?: `tel:${string}`;
  areas: readonly string[];
  biography: readonly string[];
  education: readonly EducationItem[];
  experience: readonly string[];
  seoTitle: string;
  seoDescription: string;
}>;

type TeamProfileDetail = Readonly<{
  memberNumber: string;
  slug: string;
  phone?: string;
  phoneHref?: `tel:${string}`;
  areas?: readonly string[];
  biography: readonly string[];
  education: readonly EducationItem[];
  experience: readonly string[];
  seoTitle: string;
  seoDescription: string;
}>;

const teamProfileDetails: readonly TeamProfileDetail[] = [
  {
    memberNumber: "01",
    slug: getPublishedRouteSlug(publishedRoutes.teamMembers["01"]),
    biography: [
      "Advogado, sócio fundador e Sócio Gestor da Vidolin & Goetzke Advogados Associados, responsável pela gestão estratégica e administrativa do escritório.",
      "Com mais de 10 anos de atuação, desenvolve trabalho nas áreas de Direito Civil, com ênfase em inventários e sucessões, Direito Empresarial, Startups e Inovação e Direito Desportivo, integrando prática jurídica, planejamento e inovação.",
    ],
    education: [
      {
        year: "2012",
        description:
          "Graduação em Direito — Faculdade de Educação Superior do Paraná (FESP).",
      },
      {
        year: "2014",
        description:
          "Participação em seminários de inovação na Universidade de Tecnologia de Compiègne (UTC, França).",
      },
      {
        year: "2016",
        description:
          "MBA em Gestão Estratégica da Inovação — Pontifícia Universidade Católica do Paraná (PUCPR).",
      },
      {
        year: "2022",
        description:
          "Especialização em Gestão Pública — Universidade Estadual de Ponta Grossa (UEPG).",
      },
      {
        year: "2026",
        description:
          "Participação em seminários de inovação na LIDE Itália, Milão.",
      },
    ],
    experience: [
      "Atuação em organização de processos, planejamento, gestão administrativa e estratégica e inovação aplicada ao ambiente jurídico.",
      "Foi membro titular da Comissão de Inovação e Gestão da OAB/PR (2016–2022), com atuação como coordenador adjunto do Manual de Gestão Jurídica da Seccional na área de Gestão de Recursos Humanos.",
      "É membro dos Conselhos Fiscal e Deliberativo do Paraná Clube (2023–2026), acompanhando processos internos de fiscalização e de implantação da Sociedade Anônima do Futebol (SAF) junto aos conselhos.",
      "Tem experiência no setor público voltada à gestão de políticas públicas de Ciência, Tecnologia e Inovação, com artigos publicados em congressos da área.",
    ],
    seoTitle:
      "Luis Guilherme Brandt Goetzke | Vidolin & Goetzke Advogados Associados",
    seoDescription:
      "Luis Guilherme Brandt Goetzke, advogado Sócio Gestor, com atuação em Direito Civil, inventários e sucessões, startups, inovação e Direito Desportivo.",
  },
  {
    memberNumber: "02",
    slug: getPublishedRouteSlug(publishedRoutes.teamMembers["02"]),
    biography: [
      "Advogada, sócia fundadora e Sócia Administradora da Vidolin & Goetzke Advogados Associados, responsável pela área trabalhista e pela gestão administrativa e financeira do escritório.",
      "Com mais de 10 anos de experiência, atua predominantemente em Direito do Trabalho e Direito Previdenciário, com experiência construída ao longo de mais de uma década de prática jurídica em escritórios de diferentes portes e estruturas, abrangendo condução de demandas judiciais, gestão do contencioso, negociações, recuperação de créditos e organização operacional.",
    ],
    education: [
      {
        year: "2013",
        description:
          "Graduação em Direito — Faculdade de Educação Superior do Paraná (FESP).",
      },
      {
        year: "2022",
        description:
          "Pós-graduação em Direito Securitário, com ênfase em Contratos de Seguros e Gestão de Riscos — Verbo Jurídico.",
      },
    ],
    experience: [
      "Atuação nas diferentes etapas do processo, incluindo análise inicial, definição de estratégia jurídica, audiências, elaboração de peças, recursos e acompanhamento da execução, com mais de dez anos de experiência prática na área trabalhista.",
      "Contencioso e negociações: experiência em demandas cíveis, negociações e recuperação de créditos.",
      "Gestão administrativa, financeira e jurídica: atuação na gestão administrativa e financeira do escritório, organização de equipes, processos internos, relacionamento com clientes, administração de fluxos e rotinas do contencioso e eficiência operacional.",
      "Participa de estudos na área de Direito do Trabalho e Direito Processual do Trabalho.",
      "Experiência na área de Direito do Trabalho e Direito Civil, com ênfase em contratos de seguro.",
    ],
    seoTitle:
      "Ana Carolina de Almeida Goetzke | Vidolin & Goetzke Advogados Associados",
    seoDescription:
      "Ana Carolina de Almeida Goetzke, advogada Sócia Administradora, com atuação em Direito do Trabalho, Direito Previdenciário e gestão administrativa e financeira.",
  },
  {
    memberNumber: "03",
    slug: getPublishedRouteSlug(publishedRoutes.teamMembers["03"]),
    phone: "(41) 99109-0020",
    phoneHref: "tel:+5541991090020",
    biography: [
      "Advogado, sócio fundador da Vidolin & Goetzke Advogados Associados, atuando na advocacia judicial e extrajudicial em diferentes frentes.",
      "Atua no contencioso com destaque no Direito de Família, Direito do Consumidor e Direito Eleitoral, além de atuar nas demais áreas do escritório, unindo técnica jurídica, estratégia e proximidade no atendimento.",
    ],
    education: [
      {
        year: "Graduação",
        description:
          "em Direito — Faculdade Estácio de Curitiba.",
      },
    ],
    experience: [
      "Advocacia judicial e extrajudicial: condução de demandas judiciais e administrativas e atuação perante o Poder Judiciário, órgãos públicos e instituições administrativas.",
      "Direito Civil, Família e Consumidor: atuação em questões cíveis, familiares e consumeristas, buscando soluções adequadas às particularidades de cada caso.",
      "Direito do Trabalho e Direito Administrativo: acompanhamento de demandas e procedimentos nas respectivas esferas.",
      "Direito Eleitoral: análise e condução de questões ligadas ao processo eleitoral, legislação eleitoral e demandas envolvendo candidatos, partidos e agentes públicos.",
      "Foi membro da Comissão de Direito de Família da OAB — Subseção Colombo, contribuindo para atividades institucionais e debates da área.",
      "Atuou como assessor parlamentar na Câmara Municipal de Campina Grande do Sul, contribuindo diretamente com as mudanças do município.",
    ],
    seoTitle:
      "André Henrique de Moura Vidolin | Vidolin & Goetzke Advogados Associados",
    seoDescription:
      "André Henrique de Moura Vidolin, advogado Sócio de Contencioso e Consultivo, com atuação em Direito Civil, Família, Consumidor, Trabalhista, Administrativo e Eleitoral.",
  },
];

export const teamProfileSlugs = teamProfileDetails.map(
  (profile) => profile.slug,
);

export function getTeamProfile(slug: string): TeamProfile | undefined {
  const profile = teamProfileDetails.find((item) => item.slug === slug);

  if (!profile) {
    return undefined;
  }

  const member = teamMembers.find(
    (item) => item.number === profile.memberNumber,
  );

  if (!member) {
    return undefined;
  }

  return {
    slug: profile.slug,
    name: member.name,
    role: member.role,
    oab: member.oab,
    phone: profile.phone,
    phoneHref: profile.phoneHref,
    areas: profile.areas ?? member.areas ?? [],
    biography: profile.biography,
    education: profile.education,
    experience: profile.experience,
    seoTitle: profile.seoTitle,
    seoDescription: profile.seoDescription,
  };
}
