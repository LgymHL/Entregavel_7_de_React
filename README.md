# Maratona – Guia de Séries (Entrega Parcial do Projeto Final)

Projeto final da disciplina **Desenvolvimento de Interfaces Dinâmicas e Reativas**: um guia de séries de TV que consome a API pública [TVMaze](https://www.tvmaze.com/api).

> **Status:** entrega parcial (semana 14). Estrutura de pastas, layout, rotas, serviço de API, componentes base e tema claro/escuro prontos. Busca, filtros, favoritos e página de detalhes completa ficam para a entrega final (semana 15/16).

## Escopo planejado

| Funcionalidade | Status |
| --- | --- |
| Layout com Header, Footer e `<Outlet />` | Feito |
| Rotas: Início, Séries, Detalhes (`/serie/:id`), Sobre e 404 | Feito |
| Serviço `api.js` com fetch e tratamento de erros | Feito |
| Componentes base `Button` e `Card` com Tailwind | Feito |
| Tema claro/escuro com Context API + localStorage | Feito |
| Estados de carregamento e erro | Feito |
| Busca por nome e filtro por gênero | Entrega final |
| Lista de favoritos | Entrega final |
| Detalhes com elenco e temporadas | Entrega final |
| Deploy na Vercel/Netlify | Entrega final |

## Estrutura de pastas

```
src/
├── components/        # peças reutilizáveis de interface
│   ├── Button.jsx     # variantes primary / secondary / ghost / danger (vira <Link> com a prop "to")
│   ├── Card.jsx       # container padrão
│   ├── SerieCard.jsx  # card de série (usa Card)
│   ├── Feedback.jsx   # Carregando, MensagemErro, Vazio
│   ├── Header.jsx     # NavLink + menu mobile + botão de tema
│   ├── Footer.jsx
│   ├── Layout.jsx     # Header + <Outlet /> + Footer
│   └── ThemeToggle.jsx
├── pages/             # uma página por rota
│   ├── Home.jsx
│   ├── Series.jsx
│   ├── SerieDetalhe.jsx
│   ├── Sobre.jsx
│   └── NaoEncontrado.jsx
├── services/
│   └── api.js         # toda a comunicação com a API TVMaze
├── contexts/
│   ├── ThemeContext.js
│   └── ThemeProvider.jsx  # estado do tema + localStorage + classe "dark" no <html>
├── hooks/
│   └── useTheme.js    # atalho para consumir o ThemeContext
├── App.jsx            # definição das rotas
└── main.jsx           # ThemeProvider + BrowserRouter
```

## O que foi feito

- **Parte 1 – Exercício guiado:** estrutura `components`, `pages`, `services`, `contexts`, `hooks` definida e escopo planejado (tabela acima).
- **Parte 2 – Esqueleto do app:** React Router com Layout principal (Header, Footer e `Outlet`); páginas **Início**, **Séries** e **Sobre** no menu (mais Detalhes e 404); `services/api.js` com a função de fetch pronta e já conectada às páginas; componentes base `Button` e `Card` com Tailwind.
- **Parte 3 – Desafio:** Context API (`ThemeContext`) para alternar entre tema claro e escuro em todo o app, salvando a preferência no `localStorage` (Tailwind com `darkMode: 'class'`).

## Como rodar

```bash
npm install
npm run dev
```

## Parte 4 – Reflexão

**Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?**

Separar as responsabilidades deixa cada parte do projeto com **um único motivo para mudar**:

- **`pages`** representam as telas/rotas. Elas orquestram: buscam dados, guardam estado da tela e montam a interface juntando componentes. Olhando a pasta, já se entende o mapa do aplicativo.
- **`components`** são peças visuais reutilizáveis (`Button`, `Card`, `SerieCard`). Como não sabem de onde vêm os dados, podem ser usados em várias páginas e alterados em um único lugar: mudar o estilo do `Button` atualiza o app inteiro.
- **`services`** isolam a comunicação com o mundo externo. URL base, tratamento de `response.ok`, mensagens de erro e conversão dos dados da API ficam em `api.js`. Se a API mudar (nova versão, outro provedor, autenticação), alteramos só esse arquivo, e as telas continuam iguais.
- **`contexts` e `hooks`** concentram estado global e lógica reaproveitável (tema, favoritos), evitando "prop drilling".

Na prática isso traz **manutenção mais fácil** (sabe-se onde procurar cada coisa), **reuso** (menos código duplicado), **testabilidade** (dá para testar o serviço sem renderizar telas), **trabalho em equipe** sem conflitos (cada pessoa mexe em uma camada) e **escalabilidade**: novas páginas são montadas rapidamente com as peças existentes. Sem essa organização, componentes enormes misturando `fetch`, regras e estilos ficam difíceis de entender e qualquer mudança vira risco.
