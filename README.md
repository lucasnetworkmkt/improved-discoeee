# Sementinhas de Fé — site recuperado

Recuperado em 29/11/2026 de https://sementinhadaf.vercel.app/ usando os próprios arquivos públicos da implantação.

## Abrir no computador

Execute `iniciar.cmd` nesta pasta e abra http://127.0.0.1:4174/. Requer Python. Para encerrar, pressione Ctrl+C no terminal.

## Estado atual

- Data promocional: 30/11/2026.
- Pixels diretos da Meta e da UTMify removidos. O Pixel principal AdLow está instalado uma única vez, com marketing desativado e analytics configurado via `TMTConversion.setAnalytics`, respeitando Global Privacy Control. Não foi adicionado banner de consentimento.
- `index.html`: página, textos e botões de compra.
- `style.css`: estilos responsivos.
- `app.js`: carrosséis, ampliação de imagens e botão fixo.
- `adlow.js`: configuração de analytics e passagem de parâmetros de campanha aos dois checkouts; não dispara eventos de conversão próprios.
- `adlow.test.cjs`: testes locais (`node --test adlow.test.cjs`).
- `commerce.js`: configuração do produto e checkout, sem identificador de pixel.
- `privacidade.html`: informações atualizadas sobre a página e o checkout externo.
- `assets/`: 26 imagens da página, capa da VSL e vídeo MP4 original (720 × 1280, 43,9 segundos, áudio AAC).
- As fontes Montserrat e Poppins continuam vindo do Google Fonts.

## Checkout

Os dois botões de compra mantêm o endereço original: https://pay.lowify.com.br/checkout.php?product_id=Gz41NQ.

O formulário, processamento de pagamento e eventuais scripts do checkout são administrados na Lowify e não fazem parte deste código. Nenhuma compra foi realizada nos testes.

## Hospedar na Vercel

Site estático, sem instalação de dependências e sem compilação. Use Framework Preset Other, Build Command vazio e Output Directory `.`. Publique index.html, privacidade.html, style.css, app.js, adlow.js, commerce.js e assets/.

As alterações foram feitas localmente; não foram publicadas por este trabalho.

## Backup e origem

`sementinhas-recuperado.zip` contém a versão atualizada. `recuperacao-manifesto.json` registra os tamanhos e hashes dos arquivos originais baixados, antes das alterações; é um registro histórico, não uma lista de arquivos necessários para publicar. CSS, configuração, HTML e privacidade foram alterados e tracking.js foi removido após a recuperação. Imagens, VSL e app.js permanecem originais.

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
