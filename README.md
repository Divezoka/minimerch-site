# Mini Merch

Site estático e responsivo da Mini Merch, publicado pelo Netlify.

## Estrutura

- `index.html`: catálogo
- `oversized-preto.html`: detalhe da oversized preta
- `oversized-off-white.html`: detalhe da oversized off-white
- `regular-preto.html`: detalhe da regular preta
- `regular-off-white.html`: detalhe da regular off-white
- `contato.html`: apresentação e contato
- `styles.css`: estilos desktop e mobile
- `site.js`: cabeçalho, rodapé e interações placeholder
- `images/`: fotos dos produtos, logo, slogans e ícones finais em SVG
- `fonts/`: Iosevka Charon Mono e licença OFL
- `_redirects`: redirecionamentos dos links antigos de produto

Links comerciais, WhatsApp e envio do formulário continuam sem destino real nesta etapa.
As medidas das camisetas regulares estão marcadas como pendentes até o cliente enviar os valores.

## Executar localmente

```bash
cd minimerch-site
npx netlify-cli dev --dir . --port 4174
```

Abra `http://localhost:4174`.
