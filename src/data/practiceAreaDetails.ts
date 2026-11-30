import {
  getPublishedRouteSlug,
  publishedRoutes,
} from "@/data/publishedRoutes";

export type PracticeAreaService = Readonly<{
  title: string;
  description: string;
}>;

export type PracticeAreaDetail = Readonly<{
  slug: string;
  title: string;
  eyebrow: string;
  introduction: string;
  services: readonly PracticeAreaService[];
  audience: readonly string[];
  seoTitle: string;
  seoDescription: string;
}>;

export const practiceAreaDetails = [
  {
    slug: getPublishedRouteSlug(publishedRoutes.practiceAreas["01"]),
    title: "Direito Trabalhista",
    eyebrow: "Área de atuação",
    introduction:
      "Atuação consultiva, preventiva e contenciosa nas relações de trabalho, voltada a empresas e trabalhadores na organização jurídica, na mitigação de riscos e na condução técnica de conflitos administrativos e judiciais.",
    services: [
      {
        title: "Consultoria e Prevenção Trabalhista",
        description:
          "Orientação contínua, análise de rotinas e práticas voltadas à segurança jurídica e à redução de passivos trabalhistas.",
      },
      {
        title: "Litígios de Acidentes de Trabalho e Doenças Ocupacionais",
        description:
          "Atuação em demandas judiciais e administrativas ligadas a acidentes de trabalho, doenças ocupacionais e seus desdobramentos.",
      },
      {
        title: "Estruturação Trabalhista para Empresas, Startups e Negócios Inovadores",
        description:
          "Suporte jurídico para empresas de pequeno, médio e grande porte e startups na organização de equipes, modelos de contratação e adequação trabalhista de novos negócios.",
      },
      {
        title: "Contencioso Trabalhista",
        description:
          "Representação em demandas judiciais e administrativas, incluindo defesa empresarial, reclamatórias trabalhistas e litígios sobre acidentes de trabalho e doenças ocupacionais.",
      },
      {
        title: "Reclamatórias Trabalhistas",
        description:
          "Representação em ações trabalhistas envolvendo cobrança de verbas, direitos e discussão de irregularidades nas relações de trabalho.",
      },
    ],
    audience: [
      "A atuação abrange trabalhadores urbanos, rurais, domésticos, autônomos dependentes, profissionais sem registro e empregados em situações como verbas não pagas, irregularidades contratuais, jornadas abusivas, assédio, acidentes de trabalho, doenças ocupacionais, entre outros.",
      "Também atendemos empresas de pequeno, médio e grande porte — com especial atenção a startups e negócios inovadores — na consultoria preventiva, na estruturação trabalhista, na redução de passivo e na defesa em litígios.",
    ],
    seoTitle:
      "Direito Trabalhista | Vidolin & Goetzke Advogados Associados",
    seoDescription:
      "Direito Trabalhista para empresas e trabalhadores: prevenção, estruturação trabalhista, acidentes de trabalho e representação administrativa e judicial.",
  },
  {
    slug: getPublishedRouteSlug(publishedRoutes.practiceAreas["02"]),
    title: "Direito Previdenciário",
    eyebrow: "Área de atuação",
    introduction:
      "A atuação do escritório nesta área abrange orientação técnica, planejamento contributivo e representação administrativa e judicial em matéria previdenciária e assistencial, voltados à organização previdenciária e à defesa dos direitos de segurados e beneficiários.",
    services: [
      {
        title: "Atuação Administrativa e Judicial Previdenciária",
        description:
          "Condução de requerimentos, defesas, recursos administrativos e ações judiciais previdenciárias.",
      },
      {
        title: "Planejamento Previdenciário Estratégico",
        description:
          "Análise do histórico contributivo, projeção de cenários e orientação para aposentadoria e organização previdenciária.",
      },
      {
        title: "Concessão e Revisão de Benefícios Previdenciários",
        description:
          "Orientação e atuação administrativa e judicial para concessão, revisão ou restabelecimento de benefícios.",
      },
      {
        title: "Benefícios Assistenciais (LOAS/BPC)",
        description:
          "Atuação administrativa e judicial voltada a benefícios assistenciais para idosos e pessoas com deficiência em situação de vulnerabilidade social.",
      },
      {
        title: "Acidentes do Trabalho e Benefícios por Incapacidade",
        description:
          "Condução de demandas relacionadas à incapacidade laboral temporária ou permanente e a acidentes de trabalho.",
      },
    ],
    audience: [
      "A atuação atende segurados do INSS em geral — incluindo empregados, contribuintes individuais, MEIs, facultativos e empresários — que buscam obter, revisar ou restabelecer benefícios previdenciários e assistenciais, bem como segurados incapacitados por doença ou acidente.",
      "Também abrange idosos e pessoas com deficiência em situação de vulnerabilidade social, além de clientes interessados em planejamento previdenciário estratégico para aposentadoria.",
    ],
    seoTitle:
      "Direito Previdenciário | Vidolin & Goetzke Advogados Associados",
    seoDescription:
      "Direito Previdenciário com planejamento contributivo, concessão e revisão de benefícios, LOAS/BPC e demandas por incapacidade e acidentes do trabalho.",
  },
  {
    slug: getPublishedRouteSlug(publishedRoutes.practiceAreas["03"]),
    title: "Direito Civil",
    eyebrow: "Área de atuação",
    introduction:
      "A atuação do escritório nesta área reúne assessoria jurídica preventiva e suporte judicial e extrajudicial em questões patrimoniais, Direito de Família (divórcio, pensão alimentícia, guarda de menores, tutela e curatela), Direito Sucessório (inventário judicial e extrajudicial, testamentos e heranças), questões bancárias e consumeristas, responsabilidade civil e Direito Real (ações possessórias e usucapião).",
    services: [
      {
        title: "Assessoria Jurídica Preventiva",
        description:
          "Orientação estratégica, análise de riscos e prevenção de conflitos no âmbito cível.",
      },
      {
        title: "Inventários e Sucessões",
        description:
          "Condução de inventários judiciais e extrajudiciais, partilhas, testamentos e regularização sucessória.",
      },
      {
        title: "Planejamento Patrimonial e Sucessório",
        description:
          "Estruturação jurídica voltada à organização, preservação e sucessão patrimonial.",
      },
      {
        title: "Holding Familiar",
        description:
          "Constituição e organização de estruturas societárias para gestão e proteção patrimonial e sucessória.",
      },
      {
        title: "Direito de Família",
        description:
          "Atuação em demandas familiares — como divórcio, pensão alimentícia, guarda de menores, tutela e curatela — e medidas de proteção de direitos.",
      },
      {
        title: "Responsabilidade Civil",
        description:
          "Demandas envolvendo indenizações, reparação de danos e cumprimento de obrigações.",
      },
      {
        title: "Direito do Consumidor",
        description:
          "Defesa e orientação em questões e conflitos decorrentes de relações de consumo.",
      },
      {
        title: "Propriedade e Posse",
        description:
          "Atuação em ações possessórias, usucapião e demandas relativas a bens e direitos reais.",
      },
    ],
    audience: [
      "A atuação atende pessoas físicas, famílias e empresas que necessitam de assessoria preventiva, solução de conflitos, regularização patrimonial, planejamento sucessório, estruturação de holdings familiares, atuação em inventários e demandas de família, responsabilidade civil, questões bancárias, consumo, posse e propriedade.",
      "Também abrange consumidores e cidadãos em geral que buscam proteção e reparação de direitos nas relações de consumo.",
    ],
    seoTitle:
      "Direito Civil | Vidolin & Goetzke Advogados Associados",
    seoDescription:
      "Direito Civil: família, inventários, sucessões, planejamento patrimonial, questões bancárias e de consumo, responsabilidade civil, posse e propriedade.",
  },
  {
    slug: getPublishedRouteSlug(publishedRoutes.practiceAreas["04"]),
    title: "Direito Empresarial, Startups e Inovação",
    eyebrow: "Área de atuação",
    introduction:
      "A atuação do escritório nesta área é voltada especialmente a startups, negócios inovadores e empresas, reunindo suporte jurídico preventivo e estratégico para estruturação societária, governança, contratos, projetos de inovação, captação de recursos de fomento, adequação regulatória e certificação de produtos, além de relações contratuais empresariais.",
    services: [
      {
        title: "Constituição, Reestruturação e Governança de Startups",
        description:
          "Organização societária, reestruturação de negócios e estruturação de práticas de governança.",
      },
      {
        title: "Consultoria Jurídica Empresarial Contínua",
        description:
          "Orientação recorrente alinhada ao modelo de negócio da startup ou da empresa.",
      },
      {
        title: "Consultoria Jurídica e Estratégica (Fomento e Investimentos)",
        description:
          "Suporte jurídico em captação de recursos de fomento à inovação e estruturação de relações com investidores.",
      },
      {
        title: "Revisão Legal de Projetos de Inovação",
        description:
          "Análise e adequação jurídica de projetos voltados à captação de recursos de fomento público.",
      },
      {
        title: "Contratos Empresariais",
        description:
          "Elaboração e revisão de memorandos de entendimento (MoU), contratos de parceria, vesting e demais instrumentos estratégicos.",
      },
      {
        title: "Relações Empresariais com o Poder Público",
        description:
          "Orientação e suporte jurídico nas interações e demandas empresariais perante o Poder Público.",
      },
      {
        title: "Adequação Regulatória e Certificação de Produtos",
        description:
          "Suporte jurídico em exigências regulatórias, análise de conformidade legal e revisão de contratos ligados à certificação e validação de produtos.",
      },
    ],
    audience: [
      "A atuação atende startups em estágios de ideação, tração e scale-up, founders, empresas inovadoras, investidores, aceleradoras, pequenas e médias empresas (PMEs) e organizações que demandam apoio jurídico em governança, estrutura societária, contratos empresariais e relações com o Poder Público.",
      "Também abrange demandas relacionadas à captação de recursos, adequação regulatória para editais de fomento à inovação e suporte jurídico em processos de certificação de produtos.",
    ],
    seoTitle:
      "Direito Empresarial, Startups e Inovação | Vidolin & Goetzke Advogados Associados",
    seoDescription:
      "Direito Empresarial, Startups e Inovação: governança, contratos, fomento, relações com o Poder Público, adequação regulatória e certificação de produtos.",
  },
  {
    slug: getPublishedRouteSlug(publishedRoutes.practiceAreas["05"]),
    title: "Direito Desportivo",
    eyebrow: "Área de atuação",
    introduction:
      "A atuação do escritório nesta área abrange assessoria jurídica preventiva, estruturação institucional e representação administrativa e contenciosa para entidades desportivas, clubes, atletas, treinadores e agentes do mercado esportivo, envolvendo questões societárias, contratuais, trabalhistas e disciplinares.",
    services: [
      {
        title: "Estruturação Societária e Estatutária (Clubes e SAF)",
        description:
          "Assessoria na elaboração e revisão de estatutos sociais, regimentos internos, governança corporativa e processos de constituição ou transição para Sociedade Anônima do Futebol (SAF).",
      },
      {
        title: "Contratos Desportivos e de Imagem",
        description:
          "Elaboração, revisão e negociação de contratos especiais de trabalho desportivo, contratos de formação, cessão de direitos de imagem, agenciamento e patrocínio.",
      },
      {
        title: "Justiça Desportiva e Contencioso Disciplinar",
        description:
          "Defesa e representação de atletas, comissões técnicas e entidades perante comissões disciplinares, Tribunais de Justiça Desportiva (TJD) e Superior Tribunal de Justiça Desportiva (STJD).",
      },
      {
        title: "Consultoria Preventiva e Governança Esportiva",
        description:
          "Orientação jurídica contínua sobre normas desportivas nacionais e internacionais, regulamentos de competições e conformidade institucional.",
      },
      {
        title: "Contencioso Trabalhista e Cível Desportivo",
        description:
          "Atuação em litígios envolvendo verbas desportivas, cláusulas indenizatórias, transferências, direitos econômicos e responsabilidade civil no esporte.",
      },
    ],
    audience: [
      "A atuação atende clubes, associações desportivas, Sociedades Anônimas do Futebol (SAFs), federações, ligas e projetos esportivos que necessitam de suporte em governança, revisão estatutária, estruturação societária e defesa perante a Justiça Desportiva.",
      "Também abrange atletas profissionais e amadores, treinadores, intermediários, patrocinadores e investidores que buscam segurança jurídica na elaboração de contratos, gestão de direitos de imagem e solução de conflitos desportivos.",
    ],
    seoTitle:
      "Direito Desportivo | Vidolin & Goetzke Advogados Associados",
    seoDescription:
      "Direito Desportivo: clubes e SAFs, contratos e imagem, governança, Justiça Desportiva e litígios trabalhistas e cíveis no esporte.",
  },
  {
    slug: getPublishedRouteSlug(publishedRoutes.practiceAreas["06"]),
    title: "Direito Eleitoral e Partidário",
    eyebrow: "Área de atuação",
    introduction:
      "A atuação do escritório nesta área abrange consultoria jurídica preventiva, acompanhamento de campanhas e representação administrativa e judicial para partidos políticos, pré-candidatos, candidatos, coligações e agentes políticos, assegurando conformidade legal antes, durante e após o processo eleitoral.",
    services: [
      {
        title: "Consultoria Eleitoral Preventiva e Compliance de Campanha",
        description:
          "Orientação jurídica contínua durante a pré-campanha e a campanha eleitoral, abrangendo regras de propaganda eleitoral, condutas vedadas, arrecadação e gastos.",
      },
      {
        title: "Direito Partidário e Organização Institucional",
        description:
          "Assessoria na estruturação de diretórios e comissões provisórias, elaboração e reforma de estatutos partidários, convenções, federações, coligações e resolução de conflitos internos.",
      },
      {
        title: "Registro de Candidaturas e Elegibilidade",
        description:
          "Análise técnica das condições de elegibilidade e causas de inelegibilidade, instrução de pedidos de registro e atuação em impugnações.",
      },
      {
        title: "Prestação de Contas Eleitorais e Partidárias",
        description:
          "Acompanhamento jurídico da prestação de contas de campanha e das contas anuais dos partidos políticos perante a Justiça Eleitoral, incluindo defesas e recursos.",
      },
      {
        title: "Contencioso Eleitoral",
        description:
          "Representação e defesa em ações eleitorais, representações por propaganda irregular, direito de resposta, ações de investigação judicial eleitoral (AIJE), ações de impugnação de mandato eletivo (AIME) e recursos perante os Tribunais Regionais Eleitorais (TRE) e o Tribunal Superior Eleitoral (TSE).",
      },
    ],
    audience: [
      "A atuação atende partidos políticos, diretórios municipais e estaduais, federações, coligações e lideranças partidárias que demandam organização institucional, segurança jurídica em convenções e acompanhamento de contas anuais.",
      "Também abrange pré-candidatos, candidatos, detentores de mandato eletivo, coordenadores de campanha e equipes de comunicação que buscam orientação preventiva, registro de candidaturas, regularidade na prestação de contas e defesa técnica no contencioso eleitoral.",
    ],
    seoTitle:
      "Direito Eleitoral e Partidário | Vidolin & Goetzke Advogados Associados",
    seoDescription:
      "Direito Eleitoral e Partidário: compliance de campanha, organização partidária, candidaturas, contas eleitorais e partidárias e contencioso eleitoral.",
  },
] as const satisfies readonly PracticeAreaDetail[];

export function getPracticeAreaDetail(
  slug: string,
): PracticeAreaDetail | undefined {
  return practiceAreaDetails.find((area) => area.slug === slug);
}
