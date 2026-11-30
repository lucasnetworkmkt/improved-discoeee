# Sementinhas de Fé — site recuperado

Recuperado em 29/11/2026 de https://sementinhadaf.vercel.app/ usando os próprios arquivos públicos da implantação.

## Abrir no computador

Execute `iniciar.cmd` nesta pasta e abra http://127.0.0.1:4174/. Requer Python, já disponível neste computador. Para encerrar, pressione Ctrl+C no terminal.

Use um servidor local em vez de abrir o HTML diretamente: o rastreamento usa módulos JavaScript.

## Arquivos

- `index.html`: página completa, textos e botões de compra.
- `style.css`: CSS original, sem alteração.
- `app.js`: carrosséis, ampliação de imagens e botão fixo; original, sem alteração.
- `assets/`: 26 imagens da página, capa da VSL e vídeo MP4 original (720 × 1280, 43,9 segundos, áudio AAC).
- `commerce.js`: configuração original do produto, preço, checkout e Meta Pixel.
- `tracking.js`: rastreamento original com carregamento da UTMify removido. Meta Pixel e passagem de parâmetros de campanha continuam sujeitos ao consentimento.
- `privacidade.html`: página original com referências à UTMify retiradas.
- `recuperacao-manifesto.json`: tamanhos e SHA-256 dos arquivos como foram baixados, antes das alterações descritas abaixo.

## Alterações em relação ao site publicado

Removido o carregamento de `cdn.utmify.com.br/scripts/utms/latest.js`, único carregador da UTMify encontrado. Ajustados os comentários do JavaScript, o aviso de cookies e a página de privacidade. Meta Pixel original preservado. Os arquivos index.html, tracking.js e privacidade.html diferem dos hashes originais do manifesto por essas alterações.

Os textos, preços e a data promocional de 28/11/2026 foram preservados para manter a cópia fiel. As fontes Montserrat e Poppins continuam vindo do Google Fonts, como no original.

## Checkout

Os dois botões de compra mantêm o endereço original: https://pay.lowify.com.br/checkout.php?product_id=Gz41NQ.

O checkout é um serviço externo da Lowify. Seu formulário, processamento de pagamento e eventuais scripts são administrados na Lowify e não fazem parte deste código recuperado. O botão foi testado e abriu o produto Sementinhas de Fé — Especial de Natal. Nenhuma compra foi realizada. Na conferência, a Lowify exibiu R$ 10,00 mais taxa de R$ 0,99.

## Validação realizada

- Todos os recursos locais referenciados foram recuperados.
- Imagens, CSS, app.js, commerce.js e VSL conferidos contra os hashes registrados no download.
- JavaScript passou na checagem de sintaxe do Node.
- MP4 inteiro decodificado pelo FFmpeg sem erros; reprodução confirmada no navegador.
- Carrossel, ampliação, FAQ e destino de compra testados no navegador.
- Layout conferido em desktop e viewport de celular de 390 px.
- Consentimento aceito em teste: Meta Pixel carregou e nenhum script da UTMify foi inserido.

## Hospedar novamente

É um site estático, sem instalação de dependências e sem compilação. Publique index.html, privacidade.html, style.css, app.js, commerce.js, tracking.js e a pasta assets/ em uma hospedagem estática. O site publicado original não foi alterado nesta recuperação.

Esta recuperação contém os arquivos públicos servidos pelo site; não recupera histórico Git, configurações privadas da conta Vercel ou arquivos que não estavam publicados.
