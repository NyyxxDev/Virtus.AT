# Virtus Assistência Técnica — Site

Site institucional de uma página, 100% responsivo (desktop, tablet e celular).

## Como abrir
Abra `index.html` no navegador — não precisa de servidor nem instalação.

## Estrutura dos arquivos

```
virtus-site/
├── index.html              → estrutura das seções (não precisa mexer quase nunca)
├── css/
│   └── style.css           → todo o visual (cores, fontes, layout, responsividade)
├── js/
│   ├── config.js           → ★ TELEFONE, INSTAGRAM, HORÁRIO, ENDEREÇO — edite aqui
│   ├── data.js              → ★ lista de SERVIÇOS e de perguntas do FAQ — edite aqui
│   ├── icons.js             → ícones SVG usados no site
│   ├── contact-links.js     → preenche automaticamente os links a partir de config.js
│   ├── services.js          → monta os cards de "Serviços" a partir de data.js
│   ├── faq.js                → monta e controla o acordeão de perguntas
│   ├── nav.js                 → controla o menu mobile (burger)
│   └── main.js                → arquivo que liga tudo — se algo der erro, o console
│                                 do navegador (F12 → Console) mostra em qual módulo
└── assets/
    ├── logo.jpg             → logo circular usada no menu e rodapé
    └── odin-hero.jpg        → arte do Odin usada na home
```

## Por que foi separado assim
Cada arquivo tem uma única responsabilidade. Se um botão quebrar, você sabe
exatamente onde procurar:
- Link errado de WhatsApp/Instagram → `js/config.js`
- Serviço faltando ou pergunta de FAQ errada → `js/data.js`
- Cor, fonte ou quebra de layout no celular → `css/style.css`
- Menu mobile não abre → `js/nav.js`
- Card de serviço não aparece → `js/services.js`

## Dados já atualizados
- WhatsApp: **+55 11 98665-9069**
- Instagram: **@Virtus.at**

## Ainda precisa editar (em `js/config.js`)
- `endereco` — hoje está como texto de exemplo
- `mapsQuery` — hoje aponta para "Arujá, SP" como referência do mapa

## Deploy
Qualquer serviço de hospedagem estática funciona: GitHub Pages, Netlify, Vercel,
ou simplesmente subir a pasta inteira via FTP para a hospedagem da loja.
