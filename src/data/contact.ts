export type Location = Readonly<{
  number: string;
  city: string;
  state: string;
  addressLines: readonly string[];
  postalCode: string;
}>;

const email = "vidolin.goetzke@gmail.com";
const emailSubject = "Contato pelo site institucional";

export const contact = {
  email,
  emailHref: `mailto:${email}`,
  gmailComposeUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(emailSubject)}`,
  instagram: {
    handle: "@vidolinegoetzke",
    url: "https://www.instagram.com/vidolinegoetzke/",
  },
} as const;

export const locations = [
  {
    number: "01",
    city: "Campina Grande do Sul",
    state: "PR",
    addressLines: ["Rua Pedro Bossardi, 363, sala 05", "Jardim Paulista"],
    postalCode: "83430-000",
  },
  {
    number: "02",
    city: "Curitiba",
    state: "PR",
    addressLines: [
      "Av. Sete de Setembro, 2775",
      "9º andar, conj. 316",
      "Rebouças",
    ],
    postalCode: "80230-010",
  },
] as const satisfies readonly Location[];
