# Vidolin & Goetzke Advogados Associados

Site institucional com apresentação do escritório, seis áreas jurídicas, três perfis profissionais, duas unidades e canais de contato. Gera arquivos estáticos; domínio, hospedagem e homologação ainda precisam ser concluídos. Não é declarado publicado ou pronto para produção.

## Stack e requisitos

- Next.js e eslint-config-next 16.4.6, App Router, `output: "export"`.
- React/React DOM 19.2.8, TypeScript 5.9.3, Sass 1.103.0, ESLint 9.39.5.
- Node `^22.13.0 || >=24.0.0`, considerando também as engines transitivas das ferramentas. Preferir uma versão LTS corrigida, como 22.23.5, em vez do mínimo histórico do Next.
- Verificação final com Node portátil 22.23.5 e npm 11.0.0, sem alterar as instalações globais. O Node global 22.12.0 não atende mais a todo o conjunto de ferramentas. O lockfile é versão 3; npm 11.0.0 foi validado por instalação limpa.
- As duas auditorias finais retornaram zero alertas em 30/11/2026. Isso não certifica segurança integral; repetir a consulta antes da publicação.

## Estrutura e dados

```text
src/app/                    Rotas, layout, metadata, sitemap e robots
src/components/layout/      Header, footer e menu mobile
src/components/sections/    Seções da Home
src/components/internal/    Shell, hero, breadcrumb, CTA e JSON-LD
src/components/ui/          Links com aparência de botão
src/data/                   Conteúdo local e configurações
src/lib/seo.ts              Metadata e catálogo de URLs públicas
src/styles/abstracts/       Tokens, breakpoints e mixins
src/styles/base/            Reset, foco e tipografia
src/styles/layout/          Estilos de layout
src/styles/pages/           Estilos dos templates
src/styles/sections/        Estilos das seções
public/brand/               Logo autorizado para publicação
out/                        Artefato gerado, ignorado pelo Git
```

Header, Footer, InternalPageShell, InternalHero, Breadcrumbs e InternalCta são compartilhados. Apenas MobileNavigation é um Client Component próprio.

| Arquivo em `src/data/` | Responsabilidade |
|---|---|
| `site.ts` | Nome, idioma, descrição institucional e URL oficial |
| `publishedRoutes.ts` | URLs e identificadores das áreas e perfis |
| `navigation.ts` | Cinco links do header, menu mobile e footer |
| `practiceAreas.ts` | Títulos e resumos jurídicos da Home |
| `practiceAreaDetails.ts` | Visões gerais, 35 serviços, públicos-alvo e SEO |
| `team.ts` | Nomes, cargos, OAB, resumos e destaques dos cards |
| `teamProfiles.ts` | Trajetórias, formação, experiências, telefone individual e SEO |
| `contact.ts` | E-mail, Instagram e endereços |

## Rotas

```text
/
/areas/direito-trabalhista
/areas/direito-previdenciario
/areas/direito-civil
/areas/direito-empresarial-startups
/areas/direito-desportivo
/areas/direito-eleitoral-partidario
/equipe/luis-guilherme-brandt-goetzke
/equipe/ana-carolina-de-almeida-goetzke
/equipe/andre-henrique-de-moura-vidolin
```

`#escritorio`, `#areas`, `#equipe`, `#unidades` e `#contato` são seções da Home. Não há páginas independentes dessas listagens. Sitemap e robots são arquivos técnicos, não páginas de conteúdo.

## Desenvolvimento e build

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
npm run lint
npm run typecheck
npm run build
```

Ativar primeiro uma versão compatível de Node. Desenvolvimento apenas em loopback: `http://127.0.0.1:3000`; nunca utilizar esse endereço em SEO público. `npm ci` reproduz o lockfile, sem atualizar ou corrigir automaticamente versões. Novas atualizações exigem revisão; não executar `npm audit fix` automaticamente.

Typecheck não emite JavaScript, mas pode atualizar o cache incremental ignorado. Build atualiza `.next/` e gera `out/` para hospedagem estática.

O build também executa `scripts/normalize-static-export.mjs`. No Next 16.4.6, o export Windows pode manter separadores de diretório dentro de nomes de segmentos RSC, enquanto o cliente solicita nomes separados por pontos. O script normaliza somente esses payloads TXT gerados, preservando conteúdo e URLs públicas; em exports já normalizados, não altera arquivos. Publicar o resultado de `npm run build`, incluindo todos os TXT, e testar a navegação entre páginas. Executar apenas `next build` ignora essa correção de empacotamento.

O script `start` foi removido: o Next instalado rejeita `next start` com `output: "export"`. Não há servidor de preview estático adicional instalado. Homologar `out/` em servidor estático já aprovado ou hospedagem de homologação. `next dev` não substitui o teste do artefato de produção.

## Atualização de conteúdo

Editar a fonte de dados correspondente e verificar card da Home e página interna. As seis áreas usam um template; os três perfis usam outro. Nomes, cargos, OAB e áreas dos perfis são herdados de `team.ts`: evitar duplicação. Revisar também biografias e metadados quando houver alteração editorial. Não inventar datas; seminários devem continuar identificados como participação.

Manter endereços e canais em `contact.ts`, sem duplicá-los em componentes. O Instagram correto é `@vidolinegoetzke`. O telefone de André é individual, não telefone geral ou WhatsApp.

Para futuras fotografias, obter arquivos e autorização do cliente, confirmar direitos, preparar dimensões e compressão e cadastrar caminhos, dimensões e textos alternativos. Não adicionar fotos genéricas nem substituir o logo sem aprovação.

Preservar os documentos originais Word/PDF da raiz, sem alteração, renomeação ou movimentação. Não copiá-los para `public/` ou `out/`.

## URL oficial e SEO

Configurar `SITE_URL` no ambiente de build somente após confirmação do domínio oficial. A variável não usa prefixo `NEXT_PUBLIC_` e deve conter apenas a origem HTTPS, sem caminho, query, fragmento, credenciais ou porta customizada.

O validador rejeita HTTP, IPs, localhost e sufixos locais/de teste conhecidos. Ele não comprova propriedade do domínio; a confirmação humana é obrigatória. Valores ausentes ou inválidos desativam a configuração pública.

Sem URL válida:

- O build funciona; canonical, `og:url` e BreadcrumbList são omitidos.
- O sitemap é vazio e não é referenciado pelo robots.
- Robots contém `Disallow: /`; metadata usa `noindex, nofollow`.
- Open Graph mantém título, descrição, nome e idioma, sem domínio fictício.

Com URL válida, após novo build:

- Cada página recebe canonical e URL Open Graph correspondentes à sua rota.
- Sitemap contém somente as dez páginas, sem datas de modificação inventadas.
- Robots permite indexação e referencia o sitemap.
- Páginas internas recebem BreadcrumbList.

Títulos e descriptions aprovados foram preservados. O JSON-LD da Home usa apenas dados institucionais existentes; URL é opcional. Sua serialização escapa `<` para evitar injeção de HTML.

Não existe imagem Open Graph oficial. O logo JPG quase quadrado não foi adotado automaticamente como cartão social; solicitar um ativo aprovado. Não publicar um build sem domínio como versão final. Homologação privada exige proteção na hospedagem: robots e noindex não são segurança.

## Cabeçalhos e segurança — Fase 9

Publicar somente `out/`, nunca a raiz, `.next/`, documentos, arquivos de ambiente ou dependências. A hospedagem/CDN deve aplicar os cabeçalhos; `headers()` do Next não é uma solução para este export.

Recomendações a validar:

- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- `X-Frame-Options: DENY` e CSP `frame-ancestors 'none'`.
- HSTS após validar HTTPS, com duração gradual e sem `includeSubDomains`/`preload` até avaliar todos os serviços do domínio.

Base de CSP a validar por build: `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; img-src 'self' data:; font-src 'self'; connect-src 'self'; script-src 'self' [HASHES]; style-src-elem 'self'`.

Substituir `[HASHES]` por SHA-256 de todos os scripts inline executáveis do export, inclusive hidratação Next. Gerar novamente a cada build; não usar nonce fixo, `unsafe-eval` ou liberação indiscriminada de scripts inline. Analisar todos os HTMLs e navegações.

Há atributos inline de estilo produzidos por `next/image` e pelo template 404 do framework. A inspeção do build final abrangeu os 12 HTMLs, com 13 hashes distintos de scripts inline executáveis (12 nas dez páginas de conteúdo). Para restringir `style-src-attr`, avaliar hashes com `unsafe-hashes` e compatibilidade dos navegadores ou uma concessão documentada limitada a atributos; não liberar scripts inline por esse motivo. Testar JSON-LD, hidratação e menu com a política real, inicialmente Report-Only quando disponível. Nenhum cabeçalho foi confirmado ativo em produção.

## Publicação e operação — Fase 9

1. Aprovar domínio, DNS, provedor estático, HTTPS e certificado TLS.
2. Repetir auditorias e verificações antes de publicar; tratar eventuais novos alertas.
3. Configurar `SITE_URL`, gerar novo build e conferir canonical, sitemap, robots, Open Graph e JSON-LD.
4. Resolver URLs sem extensão para seus `.html`; retornar HTTP 404 real para URLs desconhecidas, usando `404.html`.
5. Redirecionar variantes do domínio para a origem principal, preservando caminhos e evitando ciclos.
6. Configurar cabeçalhos, compressão Brotli/gzip e cache: ativos com hash podem ser imutáveis; HTML, sitemap e robots precisam permitir atualização e revalidação.
7. Publicar apenas o artefato revisado; validar HTTP, links, âncoras, URLs diretas e histórico.
8. Confirmar indexação permitida na publicação oficial e acompanhar os buscadores.
9. Guardar o artefato anterior completo para rollback atômico; invalidar caches quando necessário. Atualizações futuras devem repetir build, revisão e homologação.

## Homologação — Fase 8

Validar em 320, 375, 768, 1024, 1280 e 1440 px: overflow, legibilidade, foco, contraste, zoom, teclado e leitor de tela. A navegação completa começa em 80rem. Testar abertura, Escape, retorno do foco, cinco links, CTA, histórico e mudança de largura. Mudanças apenas de altura da viewport não devem fechar o menu.

Conferir dez páginas, 35 serviços, oito formações, quinze experiências, duas unidades e canais oficiais. Não declarar Core Web Vitals ou conformidade integral WCAG sem medições reais.

Na homologação de 30/11/2026, o Chrome instalado foi executado em sessão temporária separada, via Node portátil compatível, sem alterar Node/PATH globais nem instalar ferramentas. Foram exercitadas as dez páginas em 320, 375, 390, 767, 768, 769, 1023, 1024, 1025, 1279, 1280, 1281, 1440 e 1920 px, com capturas locais fora do repositório. O CTA de desktop teve a cascata CSS corrigida para permanecer oculto abaixo de 1280 px. A correção dos payloads RSC eliminou os 404 observados na navegação do export Windows.

O documento original de ajustes foi localizado e comparado localmente, sem alterações. Foram conferidos 140 itens editoriais, com quatro diferenças gramaticais sem mudança de sentido; Instagram correto preservado. O escritório confirmou nesta fase o vínculo no Paraná Clube (2023–2026) e a participação nos seminários da LIDE Itália em 2026. As evidências completas e a proposta sanitizada da auditoria permanecem no snapshot local; não adicionar capturas, perfis temporários do navegador ou documentos originais ao Git.

Os testes automatizados de navegador não substituem homologação humana, leitor de tela, zoom nativo e validação na hospedagem real. O teste de reflow equivalente a 200% usa viewport CSS de 640 px com DPR 2; não deve ser confundido com confirmação do controle de zoom nativo do navegador. As pendências devem ser resolvidas antes de declarar homologação integral.

## Limitações

### Dependências — atualização controlada concluída

A auditoria anterior e sua reprodução inicial apontaram 14 dependências sinalizadas (1 crítica, 5 altas, 8 moderadas), correspondentes a 28 advisories distintos; sem desenvolvimento, 3 dependências (1 crítica e 2 altas). As consultas finais completa e sem desenvolvimento retornaram zero alertas. O histórico e os relatórios finais estão em `docs/dependency-audit.json`. Contagens de dependências sinalizadas não equivalem a advisories independentes.

Alterações aplicadas:

1. Next e eslint-config-next: 16.3.1 → 16.4.6, mantendo React/React DOM 19.2.8, TypeScript 5.9.3, Sass 1.103.0 e ESLint 9.39.5.
2. Remoção do override typescript-eslint 8.46.0: o histórico não registrava justificativa e o pin impedia a resolução corrigida. O conjunto coerente resolveu em 8.74.0, com minimatch 11.0.9 por dependência do pacote-pai, sem override forçado.
3. sharp 0.35.3 → 0.35.6 via Next; source-map-js 1.2.1 → 1.3.0; brace-expansion 1.1.18 → 1.1.22; js-yaml 4.3.1 → 4.3.2; zod 4.4.3 → 4.6.7. A cópia antiga de brace-expansion 2.1.4 foi removida com a árvore anterior de typescript-eslint; a nova árvore usa 5.1.2.
4. Atualizações transitivas direcionadas dentro das faixas aceitas pelos consumidores; nenhuma transitiva promovida a dependência direta e nenhum override novo.
5. Instalação limpa, lint, TypeScript, build e comparação semântica do export verificados na Fase 7.1. Os smoke tests interativos foram executados na Fase 8 com o Chrome temporário; zoom nativo, leitura assistiva e aprovação humana final continuam pendentes.

O override existia desde o commit inicial, sem motivo documentado. Não foi necessário mantê-lo após alinhar o Next e suas ferramentas.

Após `npm ci`, `npm ls --all --json` encerrou com código zero, sem peers inválidos ou dependências obrigatórias ausentes, mas marcou `@img/sharp-wasm32@0.35.6` e `@emnapi/runtime@1.11.3` como `extraneous`. Ambos são entradas conhecidas e íntegras do lockfile, ligadas a opcionais de outras plataformas; permaneceram fisicamente na instalação Windows. O sharp nativo carregou corretamente. Essa observação do instalador está registrada, sem adicionar dependências diretas para ocultá-la.

O export sem domínio da Fase 7.1 continha 71 arquivos e 1.662.078 bytes. Após a correção CSS da Fase 8, são 71 arquivos e 1.662.110 bytes: 12 HTMLs, 45 payloads TXT, 11 arquivos JavaScript, um CSS, um JPG e um sitemap XML. O logo foi preservado; as diferenças anteriores em bundles/payloads foram geradas pelo framework. Os testes compararam o conteúdo semântico das dez páginas com o export anterior. Não foram encontrados source maps, documentos internos/do cliente, configurações privadas ou padrões de credenciais pesquisados no artefato.

O navegador da ferramenta integrada continua usando o Node global 22.12.0 e exige >=22.22.0; o runtime portátil utilizado nos comandos não altera esse processo. Na Fase 8, Escape, foco, navegação, logo e hidratação foram testados no Chrome instalado, com perfil temporário separado. O servidor de desenvolvimento foi iniciado somente em loopback para os smoke tests e encerrado após a verificação.

### Ambiente e rollback

eslint-visitor-keys 5.0.1 exige Node `^20.19.0 || ^22.13.0 || >=24`. A linha Node 20 está fora de suporte; por isso o projeto declara Node 22 compatível ou >=24 e recomenda uma LTS corrigida. Node 22.12.0 não deve ser usado para afirmar compatibilidade plena, mesmo quando alguns comandos conseguem executar.

Para atualizar o ambiente, com aprovação separada quando houver alteração global: selecionar 22.23.5 ou LTS corrigida compatível, usar um gerenciador de versões já aprovado ou distribuição portátil oficial, conferir o SHA-256 publicado pelo Node e ativar a versão apenas na sessão. Executar `node --version`, `npm --version`, `npm ci` e todas as verificações antes de adotá-la na CI/hospedagem de build. Nenhum serviço de desenvolvimento deve ser exposto à rede durante essa avaliação.

Rollback do ambiente isolado: encerrar a sessão ou restaurar seu PATH anterior. Rollback das dependências: recuperar conjuntamente package.json e package-lock.json do snapshot anterior e reinstalar em runtime compatível. Não publicar esse rollback vulnerável sem nova análise. Nunca usar reset/clean para apagar alterações editoriais locais.

Next e bibliotecas de processamento continuam relevantes em desenvolvimento/build, embora o artefato publicado não execute um servidor Node. As falhas de rotas de servidor, otimização de imagens e cache não devem ser automaticamente atribuídas ao host puramente estático; também não justificam ignorar o risco do ambiente que gera o site.

### Pendências gerais

- Domínio/hospedagem, zoom nativo de 200%, leitura assistiva e aprovação humana final da homologação pendentes.
- Nenhum alerta residual nas consultas finais registradas; vulnerabilidades não catalogadas e riscos de ambiente permanecem possíveis.
- BW Gradual e Arsenal estão declaradas, mas não há webfonts oficiais. Solicitar arquivos e licença ao cliente; não baixar ou substituir automaticamente.
- Logo JPG: 166.169 bytes, dimensões declaradas de 1800 × 1587; otimização automática desativada. Avaliar SVG oficial ou WebP/AVIF aprovado, sem modificar o original automaticamente.
- Não há analytics, rastreamento, formulários, WhatsApp, CMS, backend ou autenticação. Novos serviços exigem autorização.
