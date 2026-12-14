# Site do MEI — Projeto de Extensão I

Site institucional de página única (HTML, CSS e JavaScript puros, sem
framework) criado para um microempreendedor individual (MEI), como ação do
Projeto de Extensão I — Ciência da Computação (Programa de Contexto à
Comunidade).

## Estrutura

```
site-mei/
├── index.html            # página principal (todas as seções)
├── assets/
│   ├── css/style.css     # estilos
│   ├── js/main.js        # configuração (WhatsApp) e interações
│   ├── img/              # fotos do profissional e dos trabalhos
│   └── icons/            # favicon e ícones
├── docs/                 # templates do projeto de extensão (PDCA e Relatório Final)
└── .vscode/              # configurações do editor
```

## Como visualizar

Abra a pasta no VS Code e use a extensão **Live Server** (botão
"Go Live"), ou simplesmente abra o `index.html` no navegador.

## Checklist — o que trocar pelos dados reais do MEI

- [ ] Nome do negócio (logo, título da página e rodapé) — `index.html`
- [ ] Frase principal e descrição do hero — `index.html`
- [ ] Texto "Sobre" e diferenciais — `index.html`
- [ ] Serviços oferecidos (3 cartões) — `index.html`
- [ ] Foto do profissional/trabalho em `assets/img/` e trocar o placeholder
- [ ] Número de WhatsApp e telefone exibido — `assets/js/main.js` (CONFIG)
- [ ] E-mail, horários, área atendida e CNPJ — `index.html`
- [ ] Cores do site, se quiser — variáveis no topo de `assets/css/style.css`

## Publicação (opções gratuitas)

- GitHub Pages, Netlify ou Vercel: basta enviar esta pasta.
- Depois de publicado, vale cadastrar o link no Google Meu Negócio do MEI.
