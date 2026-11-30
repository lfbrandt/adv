export function parseSiteUrl(value: string | undefined): URL | undefined {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    if (
      url.protocol !== "https:" ||
      url.username || url.password || url.port ||
      url.pathname !== "/" || url.search || url.hash ||
      !host.includes(".") || host.endsWith(".") || /[:\[\]]/.test(host) ||
      /^\d+(\.\d+){3}$/.test(host) ||
      /\.(localhost|local|internal|lan|test|invalid|example)$/.test(host) ||
      /(^|\.)example\.(com|net|org)$/.test(host)
    ) return undefined;

    return url;
  } catch {
    return undefined;
  }
}

export const site = {
  name: "Vidolin & Goetzke Advogados Associados",
  description: "Soluções jurídicas com visão estratégica, atuação especializada e atendimento próximo.",
  language: "pt-BR",
  locale: "pt_BR",
  url: parseSiteUrl(process.env.SITE_URL),
} as const;
