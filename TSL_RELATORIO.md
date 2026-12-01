# TSL Sementinhas de Fé — relatório da revisão

> Atualização de escopo em 01/12/2026: após validar a branch separada, o usuário autorizou publicar a TSL na página original. A versão foi integrada à main; a avaliação e as medições abaixo registram a fase de validação. A versão anterior continua em comparacao.html.

## Preservação e escopo

Base `b0b5af2`; branch `codex/tsl-natal-visual`. A branch main e a URL de produção não foram substituídas. Backup integral local em `../backup-antes-tsl-b0b5af2.zip`; página anterior disponível em `comparacao.html`, usando `style-original.css` e `app-original.js`. O vídeo e todas as mídias originais continuam no repositório para comparação, mas a TSL não carrega a VSL.

## Estrutura implementada

1. Headline e subheadline idênticas, mockup fornecido, +300 moldes, 6 bônus, preço e compra direta.
2. Uma seção com lembrancinhas montadas primeiro e moldes depois. As 14 imagens originais foram mantidas, sem inventar correspondência entre modelos.
3. Imprima, recorte, monte: três etapas curtas.
4. Prints existentes 15, 16 e 19; sem edição dos relatos. O print 17 contém “[valor real]” e foi excluído da seleção. A autenticidade dos relatos não pode ser comprovada apenas pelo código.
5. Seis bônus com nomes/capas preservados, benefícios resumidos e indicação de inclusão. Ancoragens de preço mantidas por instrução posterior do usuário; seus valores não foram auditados comercialmente.
6. Oferta original com lista, acesso por e-mail, preço, botão e selo original de garantia imediatamente abaixo.
7. Seis perguntas recolhidas e rodapé compacto, sem história institucional.

Removidos da TSL: player e estilos de vídeo, cards de público, história sobre o Natal, propósito institucional, blocos independentes de entrega/garantia, CTAs excedentes e data promocional. O cabeçalho mantém o estilo natalino sem prazo ou cronômetro.

## Oferta e rastreamento

- Preço do produto R$10,00, checkout original da Lowify. Em 01/12/2026, o checkout exibiu taxa obrigatória de R$0,99 e total R$10,99, sem adicionais opcionais. Essa composição está informada junto aos preços e no botão fixo. Nenhuma compra foi realizada.
- Três CTAs principais (hero, bônus, oferta) e o botão fixo mobile vão diretamente ao mesmo produto. Links funcionam sem SDK; UTMs e tmt_campaign/tmt_adset/tmt_ad chegam ao checkout.
- `adlow.js` está byte a byte preservado. SDK, chave de pixel e identificador de página originais mantidos, com uma instalação por documento. Não foram adicionados eventos manuais de conversão ou Purchase.
- A versão original não tinha pixel Meta direto ativo; marketing do AdLow estava negado. Essa configuração foi preservada. Não foram alteradas configurações remotas, campanhas, CAPI ou integrações da Lowify.
- Chaves de bloco reutilizadas: hero, moldes (agora a demonstração unificada), montagem, prova_social, bonus, oferta e proposito (agora o último bloco/FAQ, preservando a chegada). Chaves de seções retiradas não recebem eventos nesta versão. Antes de direcionar tráfego, revisar na AdLow os nomes/relatórios de blocos; não foi feita mudança remota nem confirmada recepção no painel.

## Desempenho medido

Lighthouse mobile padrão, rede/CPU simuladas, uma execução por variante relatada. Relatório numérico em `reports/performance.json`. O par local usa o mesmo servidor Python e condições; produção é um contexto separado.

| Métrica | Anterior local | TSL local final |
| --- | ---: | ---: |
| Performance | 98/100 | 95/100 |
| LCP | 2,35 s | 2,71 s |
| CLS | 0,000 | 0,000 |
| Total Blocking Time | 50 ms | 119 ms |
| Speed Index | 2,00 s | 1,39 s |

A original em produção mediu 88/100, LCP 2,34 s, CLS 0,142 e TBT 239 ms. Não é uma comparação direta com localhost. A primeira tentativa da TSL teve LCP 7,53 s; o atraso das galerias e o mockup responsivo reduziram esse valor a 2,71 s. O alvo de LCP ≤2,5 s ainda não foi atingido na medição final. INP exige interações/dados de usuários e não foi medido; TBT não é INP. Não há comprovação de aumento de conversão, redução de CPA ou melhoria dos dados reais de produção.

O mockup original fornecido tem cerca de 2,97 MB; há AVIF responsivo (640/800/1100) e WebP alternativo (640/1100). Imagem principal prioritária; fontes WOFF2 locais com swap e preload; imagens inferiores aguardam proximidade da tela com IntersectionObserver, com fallback noscript e fallback para navegadores sem IntersectionObserver. Dimensões reservadas. Atualizações de carrossel agrupadas em requestAnimationFrame. Sem download de MP4 na TSL.

## Testes executados

- 10 testes Node: recursos locais/MP4 de comparação, Pixel único, sete blocos, quatro CTAs, conteúdo preservado, seis FAQs, UTMs, dados não encaminhados e navegação sem SDK.
- Navegador em 360×640, 375×667, 390×844, 430×932 e desktop 1280×900: sem overflow horizontal; hero e mockups proporcionais; preço na primeira seção; os CTAs iniciais ficaram visíveis nas quatro resoluções mobile testadas.
- Ampliação carregou imagem original; carrossel e accordion funcionaram; clique do CTA abriu o produto correto com os parâmetros. Nenhum erro de console observado na revisão local.

## Limitações comerciais e operacionais

O código original não fornece CNPJ/nome legal do fornecedor nem contato direto verificável. Não foram inventados: o rodapé aponta para os canais informados no checkout/comprovante e mantém privacidade e termos da Lowify. Revisar esses dados antes de promover. Não foi comprado o material para auditar entrega/licença; foram preservadas as condições existentes. O checkout externo ainda tem seu próprio cronômetro, fora do escopo desta edição.

## Arquivos alterados/criados

- `index.html`: sete seções, três CTAs e fixo, taxa transparente, mockup prioritário e carregamento progressivo.
- `style.css`: compactação, responsividade e retirada de regras de vídeo/seções aposentadas.
- `app.js`: mídias progressivas, agrupamento de atualização de carrosséis e visibilidade do fixo perto dos CTAs.
- `adlow.test.cjs`, `tsl.test.cjs`: contratos da nova estrutura e regressões de navegação/rastreamento.
- `comparacao.html`, `style-original.css`, `app-original.js`: versão anterior para comparação.
- `assets/mockup-tsl-original.png`, `assets/optimized/mockup-tsl-{640,1100}.webp`, `assets/optimized/mockup-tsl-{640,800,1100}.avif`: somente derivados do mockup fornecido, sem novas artes.
- `README.md`, `tasks/plan.md`, `reports/performance.json`, `TSL_RELATORIO.md`: execução e evidências.

Nenhuma alteração em `adlow.js`, `commerce.js`, fontes, imagens anteriores ou checkout. A promoção para produção foi autorizada explicitamente pelo usuário após a fase de validação. A página anterior continua disponível para comparação.
