# TSL visual — página principal

TSL desenvolvida em `codex/tsl-natal-visual`, base `b0b5af2`, e integrada à `main` após autorização explícita do usuário em 01/12/2026. O domínio principal recebe a TSL; a versão anterior permanece em `/comparacao.html`.

Execute `iniciar.cmd` para a TSL em `/`. A página anterior está em `/comparacao.html`, com CSS e JavaScript próprios preservados. Veja `TSL_RELATORIO.md` para estrutura, testes, limites e lista de arquivos. Backup integral anterior: `../backup-antes-tsl-b0b5af2.zip` no workspace.

Testes: `node --test adlow.test.cjs media.test.cjs tsl.test.cjs`.

Abaixo está o histórico da recuperação, anterior à reestruturação da TSL (as referências a 13 blocos e VSL descrevem a versão anterior):

---

# Sementinhas de Fé — site recuperado

Recuperado em 29/11/2026 de https://sementinhadaf.vercel.app/ usando os próprios arquivos públicos da implantação.

## Abrir no computador

Execute `iniciar.cmd` nesta pasta e abra http://127.0.0.1:4174/. Requer Python. Para encerrar, pressione Ctrl+C no terminal.

## Estado atual

- Data promocional: 01/12/2026.
- Pixels diretos da Meta e da UTMify removidos. O Pixel principal AdLow está instalado uma única vez, com marketing desativado e analytics configurado via `TMTConversion.setAnalytics`, respeitando Global Privacy Control. Não foi adicionado banner de consentimento.
- `index.html`: página, textos e botões de compra.
- `style.css`: estilos responsivos.
- `app.js`: carrosséis, ampliação de imagens e botão fixo.
- `adlow.js`: configuração de analytics e passagem de parâmetros de campanha aos dois checkouts; não dispara eventos de conversão próprios.
- `adlow.test.cjs`: testes locais (`node --test adlow.test.cjs`).
- `commerce.js`: configuração do produto e checkout, sem identificador de pixel.
- `privacidade.html`: informações atualizadas sobre a página e o checkout externo.
- `assets/`: 26 imagens da página, capa da VSL e vídeo MP4 original (720 × 1280, 43,9 segundos, áudio AAC).
- As mesmas fontes Montserrat e Poppins agora são servidas localmente em `assets/fonts/`, com suas licenças OFL.

## Checkout

Os dois botões de compra mantêm o endereço original: https://pay.lowify.com.br/checkout.php?product_id=Gz41NQ.

O formulário, processamento de pagamento e eventuais scripts do checkout são administrados na Lowify e não fazem parte deste código. Nenhuma compra foi realizada nos testes.

## Hospedar na Vercel

Site estático, sem instalação de dependências e sem compilação. Use Framework Preset Other, Build Command vazio e Output Directory `.`. Publique index.html, privacidade.html, style.css, app.js, adlow.js, commerce.js e assets/.

As alterações foram feitas localmente; não foram publicadas por este trabalho.

## Backup e origem

`sementinhas-recuperado.zip` contém a versão atualizada. `recuperacao-manifesto.json` registra os tamanhos e hashes dos arquivos originais baixados, antes das alterações; é um registro histórico, não uma lista de arquivos necessários para publicar. CSS, configuração, HTML e privacidade foram alterados e tracking.js foi removido após a recuperação. As imagens originais e a VSL permanecem intactas. A página usa cópias de imagem menores; app.js abre o original na ampliação.

Esta recuperação não inclui histórico Git, configurações privadas da Vercel ou arquivos que não estavam publicados.

## Integração AdLow

Pixel principal: `003231df-1a87-4158-baf0-1d83b076f837` (Pixel Milionário).
Página: `0a4cead690d04a81bec5ee5235c89e77` no elemento main.
As 13 seções irmãs possuem `data-tmt-page-block`, de hero até proposito, sem marcação de modais ou botão fixo. O bloco proposito é o objetivo de chegada configurado na AdLow. Os dois links externos têm `data-tmt-checkout`; o Pixel principal observa e registra a conversão.

O SDK carrega com analytics inicialmente negado; o evento oficial tmtconversionready configura `setAnalytics` conforme Global Privacy Control. Não há CMP instalado. Se uma CMP for adicionada, ligue sua escolha de analytics à mesma API. Marketing permanece negado para não reintroduzir os pixels removidos anteriormente.

### Parâmetros no anúncio Meta

Cole no campo Parâmetros de URL do anúncio (a Meta substitui os modelos):

```
utm_source={{site_source_name}}&utm_medium=paid_social&tmt_campaign={{campaign.id}}&tmt_adset={{adset.id}}&tmt_ad={{ad.id}}
```

A página recebe os valores na URL e os preserva nos botões de checkout. Também preserva as UTMs usuais e fbclid, sem substituir valores já presentes no checkout. Não encaminha campos arbitrários, modelos não resolvidos ou valores com aparência de e-mail/CPF. Nenhuma informação de formulário é coletada pelo código local.

### Validação

Os testes locais conferem a instalação única, a ordem dos blocos, os dois checkouts, a passagem dos parâmetros e o respeito ao GPC. Validação no relatório Teste ainda pendente: o painel AdLow exige login nesta sessão. O SDK público não expõe um parâmetro de URL testMode; não foi inventado um. Confirme o modo Teste no Pixel Milionário no painel, publique a versão atualizada e abra o relatório Teste durante uma visita à página, percorrendo os blocos até proposito e clicando em um CTA externo sem concluir uma compra. Não considere esses testes locais como confirmação de coleta na produção.

## Hero mobile e desempenho — 30/11/2026

- Hero centralizada com uma linha flexível para a VSL, usando a altura disponível em `svh`. Headline, vídeo completo, subheadline, CTA e aviso de compra cabem na primeira tela nas resoluções testadas. A VSL também passou de 19rem para 17rem no desktop.
- Conferido no navegador em 320×568, 360×640, 375×667, 390×700, 390×844 e 430×932. Em 390×700, o final do CTA passou de aproximadamente 959px para 666px. Não há corte de conteúdo; telas excepcionalmente baixas ou fontes ampliadas podem exigir rolagem.
- `assets/optimized/`: versões WebP em 480 e 960px com `srcset`, carregamento lazy e dimensões explícitas. As 26 imagens originais somam 5.806.858 bytes; o conjunto de 480px soma 1.515.916 bytes (73,9% menor) e o de 960px soma 4.022.712 bytes (30,7% menor). O navegador escolhe a resolução. São tamanhos de arquivo, não tempos medidos na produção.
- Capa da VSL em 480px com preload prioritário. O MP4 segue com `preload="none"` e só é solicitado ao reproduzir. Reprodução conferida no navegador: 43,9 segundos.
- Fontes WOFF2 locais com `font-display:swap`, preload dos dois pesos usados na primeira tela e sem CSS remoto do Google Fonts.
- Os originais são carregados somente ao ampliar as imagens. Para regenerar as versões, execute `python optimize-assets.py` (requer FFmpeg e FFprobe).
- Pixel AdLow único, 13 blocos e checkout preservados; testes de integração continuam passando. Não há confirmação de ganho de LCP/tempo de carregamento na Vercel até publicar e medir a versão atualizada.

Arquivos desta revisão: index.html, style.css, app.js, privacidade.html, README.md, optimize-assets.py, assets/optimized/*, assets/fonts/* e sementinhas-recuperado.zip.
