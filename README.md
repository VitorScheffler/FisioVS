# FisioVS — Vitória Scheffler, Fisioterapeuta

Site estático (HTML + CSS + JS, sem build) em https://fisiovs.digitalvs.com.br/

## Estrutura
- `index.html` — página única (SEO, dados estruturados schema.org, conteúdo)
- `assets/css/style.css` — estilos
- `assets/js/script.js` — menu, animações, FAQ, rastreio de cliques no WhatsApp
- `assets/img/opt/` — imagens otimizadas usadas pelo site (WebP/JPG, favicons, og-image)
- `assets/img/*.png|jpg` — originais (não usados pelo site)
- `sitemap.xml`, `robots.txt`, `site.webmanifest`, `favicon.ico`, `404.html`

## Próximos passos
- [ ] Trocar `CREFITO-5 XXXXXX-F` (2 lugares no index.html) pelo registro real
- [ ] Testar o link do WhatsApp; se não abrir, adicionar um 9 no início do número (55 51 9 9667-7041) em todos os links
- [ ] Revisão dos textos (serviços e perguntas frequentes) pela Vitória
- [ ] Criar o Perfil da Empresa no Google (ver abaixo)
- [ ] Fotos reais de atendimento (com autorização dos pacientes)
- [ ] Google Analytics (os botões de WhatsApp já enviam o evento `contato_whatsapp`) + aviso de cookies (LGPD)
- [ ] Atualizar `<lastmod>` do sitemap.xml a cada mudança relevante

## Cidades atendidas
Ivoti (cidade principal), Dois Irmãos, Estância Velha, Presidente Lucena, Lindolfo Collor, Linha Nova e região.
Aparecem no título, na descrição, nos dados estruturados (areaServed), na seção "Onde atendo" e no FAQ.
Para adicionar uma cidade, atualize esses pontos no index.html.

## Colocar no Google
1. Google Search Console → adicionar propriedade do domínio → verificar (DNS ou meta tag no `<head>`)
2. Enviar `https://fisiovs.digitalvs.com.br/sitemap.xml`
3. Inspecionar URL → "Solicitar indexação"
4. Criar o **Perfil da Empresa no Google** (Google Meu Negócio) como empresa de área de serviço
   (sem endereço público), categoria "Fisioterapeuta", área: Ivoti e cidades atendidas,
   com link para o site. É o que faz aparecer no Google Maps e no "fisioterapeuta perto de mim".
5. Testar os dados estruturados: https://search.google.com/test/rich-results
