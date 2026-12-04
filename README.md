<div align="center">

# 🥖 Padaria Pão de Serra

**Padaria artesanal da Serra Gaúcha: 100% natural, feita de modo tradicional.**

[![Acessar o site](https://img.shields.io/badge/ACESSAR_O_SITE-site--padaria--zeta.vercel.app-2ea44f?style=for-the-badge&logo=vercel&logoColor=white)](https://site-padaria-zeta.vercel.app/)

![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green?style=flat-square)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=flat-square)
![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A5%2020.9-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)

<img src="./docs/preview-home.png" alt="Página inicial do site Padaria Pão de Serra" width="720" />

</div>

---

## 📖 Sobre o projeto

Site institucional de uma padaria artesanal da **Serra Gaúcha**, com produção 100% natural e feita de modo tradicional, com fermentação lenta e levain vivo.

O projeto apresenta a padaria e permite que o cliente:

- 🍞 **conheça o cardápio** e navegue pelos produtos por categoria
- 🛒 **faça pedidos e encomendas** escolhendo itens, quantidades, data e forma de retirada ou entrega
- 📍 **encontre a padaria** com endereço, horários e mapa
- 💬 **tire suas dúvidas** pelas perguntas frequentes e pelo formulário de contato

---

## 🧰 Tecnologias

<div align="center">

<img src="https://skillicons.dev/icons?i=nextjs,react,ts,styledcomponents,mui,nodejs,npm,eslint,prettier,vercel,git,vscode&perline=12" alt="Ícones das tecnologias utilizadas" />

</div>

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![styled-components](https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styledcomponents&logoColor=white)
![Material UI](https://img.shields.io/badge/Material_UI-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

| Área           | Ferramentas                                                   |
| -------------- | ------------------------------------------------------------- |
| ⚙️ Framework   | Next.js 16 (App Router) e React 19                            |
| 🧾 Linguagem   | TypeScript                                                    |
| 🎨 Estilização | styled-components e Material UI (via `@mui/styled-engine-sc`) |
| 📝 Formulários | React Hook Form                                               |
| 🗺️ Mapa        | Leaflet e React Leaflet (OpenStreetMap)                       |
| 🔣 Ícones      | Lucide React e MUI Icons                                      |
| 🔤 Fontes      | Playfair Display e Plus Jakarta Sans (`next/font`)            |
| ✅ Qualidade   | ESLint e Prettier                                             |
| 🚀 Deploy      | Vercel                                                        |

---

## 🖼️ Telas

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/preview-sobre.png" alt="Página Sobre" /><br />
      <sub><b>📜 Sobre:</b> história, origem e pilares da padaria</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/preview-produtos.png" alt="Página Produtos e formulário de encomendas" /><br />
      <sub><b>🥐 Produtos:</b> cardápio por categoria e formulário de encomendas</sub>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="./docs/preview-localizacao.png" alt="Página Localização e contato" width="50%" /><br />
      <sub><b>📍 Localização:</b> contato, formulário de mensagem e mapa</sub>
    </td>
  </tr>
</table>

---

## ✨ Funcionalidades

- 🏠 **Home** com destaques das fornadas, essência da marca e perguntas frequentes em acordeão
- 📜 **Sobre** com a história da padaria e seus três pilares: ingredientes, tradição e paixão pela panificação
- 🥖 **Produtos** com 25 itens filtráveis por categoria (Especiais, Pães, Salgados, Doces e Bolos)
- 🧾 **Encomendas** com formulário em etapas: dados de contato, seleção de itens com quantidade, agendamento da fornada, retirada ou entrega e instruções especiais
- 💬 **Contato** com formulário de mensagem validado (nome, e-mail, assunto e mensagem) e canais de atendimento
- 🗺️ **Localização** com mapa interativo
- 📱 Layout responsivo e navegação com indicação da página ativa

---

## 📁 Estrutura

```
src/
├── app/
│   ├── (Pages)/
│   │   ├── (home)/       # página inicial
│   │   ├── about/        # sobre
│   │   ├── product/      # cardápio e encomendas
│   │   └── location/     # contato e mapa
│   ├── layout.tsx
│   └── registry.tsx      # registro do styled-components (SSR)
├── components/           # Header, Footer, Product, Forms, Map, Cards...
├── data/menu.ts          # itens do cardápio
├── lib/                  # tema e providers
└── types/                # tipagens
public/
└── menu/                 # fotos dos produtos
docs/                     # prints usados neste README
```

---

## 🚀 Como rodar

**Pré-requisitos:** Node.js 20.9 ou superior e npm.

```bash
# clonar o repositório
git clone https://github.com/DevGlener/Site-Padaria.git
cd Site-Padaria

# instalar as dependências
npm install

# iniciar em desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### 📜 Scripts

| Comando                | Descrição                                   |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento                 |
| `npm run build`        | Build de produção                           |
| `npm run start`        | Executa o build de produção                 |
| `npm run lint`         | Verifica o código com ESLint                |
| `npm run lint:fix`     | Corrige problemas do ESLint automaticamente |
| `npm run format`       | Formata o código com Prettier               |
| `npm run format:check` | Verifica a formatação                       |

---

## 🍽️ Cardápio e imagens

As fotos ficam em `public/menu/` e são referenciadas em `src/data/menu.ts` (por exemplo, `/menu/croissant-tradicional.jpg`). Foram obtidas no [Unsplash](https://unsplash.com), cuja [licença](https://unsplash.com/license) permite uso gratuito.

Para adicionar um produto, inclua um item em `src/data/menu.ts`:

```ts
{
  id: 26,
  category: 'paes',
  name: 'Nome do produto',
  priceFormatted: 'R$ 0,00',
  description: 'Descrição curta.',
  image: '/menu/nome-do-produto.jpg',
  imageAlt: 'Descrição da imagem',
  tag: null
}
```

---

## 🔮 Próximos passos

- [ ] Enviar pedidos e mensagens para um backend ou e-mail (hoje os formulários validam no front-end)
- [ ] Testes automatizados (formulário de encomendas e filtro do cardápio)
- [ ] Melhorias de SEO e acessibilidade

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

<div align="center">

Feito com 🥖 e ☕ por **[DevGlener](https://github.com/DevGlener)**

[![GitHub](https://img.shields.io/badge/GitHub-DevGlener-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/DevGlener)

</div>
