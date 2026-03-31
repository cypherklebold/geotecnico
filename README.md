# GeoTécnico — Landing Page

Landing page profissional para geógrafo. Desenvolvida em React.

---

## ▶️ Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 16 ou superior
- npm (já vem com o Node)

### Passo a passo

```bash
# 1. Instale as dependências
npm install

# 2. Rode em modo desenvolvimento (abre no navegador automaticamente)
npm start
```

Acesse: **http://localhost:3000**

---

## 🏗️ Como gerar os arquivos para hospedagem

```bash
npm run build
```

Isso cria uma pasta `build/` com os arquivos estáticos prontos para subir em qualquer servidor.

---

## 🌐 Onde hospedar (gratuito)

### Opção 1 — Vercel (recomendado, mais fácil)
1. Crie conta em https://vercel.com
2. Instale a CLI: `npm i -g vercel`
3. Na pasta do projeto, rode: `vercel`
4. Siga as instruções — em 2 minutos está no ar

### Opção 2 — Netlify
1. Rode `npm run build`
2. Acesse https://app.netlify.com
3. Arraste a pasta `build/` para a área de upload
4. Pronto — ganha um domínio `.netlify.app` gratuito

### Opção 3 — GitHub Pages
1. Suba o projeto no GitHub
2. No `package.json`, adicione: `"homepage": "https://seuusuario.github.io/geotecnico"`
3. Instale: `npm install --save-dev gh-pages`
4. Adicione nos scripts: `"predeploy": "npm run build"` e `"deploy": "gh-pages -d build"`
5. Rode: `npm run deploy`

---

## ✏️ Personalizações principais

Abra o arquivo `src/App.jsx` e edite:

```js
// Linha ~180 — seu número de WhatsApp (formato internacional, sem + e sem espaços)
const WA_LINK = "https://wa.me/5554999999999?text=...";

// Linha ~181 — seu e-mail
const EMAIL = "contato@geotecnico.com.br";
```

Outras personalizações:
- **Nome/marca** → procure por `GeoTécnico` no arquivo
- **Número CREA** → procure por `CREA-RS` no rodapé
- **Localização** → procure por `Sul do Brasil`
- **Depoimentos** → seção "DEPOIMENTOS" (dados fictícios — substitua pelos reais)
- **Projetos** → seção "PROJETOS" (substitua pelos seus casos reais)

---

## 📁 Estrutura do projeto

```
geotecnico/
├── public/
│   └── index.html        ← HTML base + meta tags SEO
├── src/
│   ├── index.js          ← Ponto de entrada React
│   └── App.jsx           ← Todo o conteúdo da landing page
├── package.json
└── README.md
```
