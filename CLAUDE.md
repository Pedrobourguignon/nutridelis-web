# Nutridelis Web

## Projeto

Frontend do Nutridelis — app de informacoes nutricionais e equivalencia alimentar baseado na TACO.

- **Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui
- **API**: nutridelis-api rodando em `http://localhost:4000`
- **Porta**: `http://localhost:3000`

## Idiomas

- **Respostas ao usuario**: sempre em portugues brasileiro
- **Codigo**: comentarios e nomes de variaveis em ingles
- **Documentacao**: portugues
- **Textos da interface**: portugues brasileiro

## Design

- **Mobile first**: sempre desenvolver para mobile primeiro, depois adaptar para desktop
- **Componentes UI**: usar shadcn/ui como base, customizar quando necessario
- **Icones**: lucide-react (ja instalado com shadcn/ui)
- **Tema**: implementar switch de dark/light mode. Respeitar preferencia do sistema como default, permitir toggle manual pelo usuario

## Estrategia de Testes (ordem de prioridade)

1. **E2E (Playwright)** — pasta `e2e/` — testar fluxos completos do usuario
2. **Integracao** — pasta `__tests__/` — testar componentes com suas dependencias
3. **Unit** — co-localizados com o codigo (`*.test.ts`) — testar logica isolada

Regra: **escrever testes ANTES de implementar a funcionalidade** (TDD).

### Playwright

- Config: `playwright.config.ts`
- Projetos: Mobile Chrome, Mobile Safari, Desktop Chrome (mobile first)
- Comando: `npm run test:e2e`

## Estrutura do projeto

```
src/
  app/                    # App Router (pages e layouts)
  components/
    ui/                   # Componentes shadcn/ui
    [feature]/            # Componentes por feature
  lib/                    # Utilitarios (utils.ts, api client, etc.)
  hooks/                  # Custom hooks
  types/                  # Tipos compartilhados
e2e/                      # Testes E2E (Playwright)
__tests__/                # Testes de integracao
```

## Convencoes

- Componentes: PascalCase (ex: `FoodCard.tsx`)
- Hooks: camelCase com prefixo `use` (ex: `useFoodSearch.ts`)
- Tipos: PascalCase com sufixo descritivo (ex: `FoodResponse`, `SearchParams`)
- Arquivos de pagina: `page.tsx` (App Router)
- Layouts: `layout.tsx`
- Usar Server Components por padrao; Client Components (`"use client"`) apenas quando necessario
- Usar **React Query (TanStack Query)** para todas as requisicoes HTTP no client side
- Exibir **Skeletons** durante o loading das requisicoes (nunca spinners soltos ou tela em branco)
- Usar **React Context** para compartilhar estado entre componentes. Evitar prop drilling

## Naming conventions

- Classes: PascalCase
- Variaveis: camelCase
- Arquivos de componente: PascalCase
- Arquivos utilitarios: camelCase

## Clean Code

- **Limite de linhas por componente**: maximo de **200 linhas**. Se ultrapassar, extrair subcomponentes ou custom hooks
- **Nomes descritivos**: funcoes, variaveis e componentes devem deixar claro o que fazem sem precisar ler a implementacao
  - Evitar: `handleClick`, `processData`, `doStuff`, `temp`, `data`, `info`
  - Preferir: `handleAddToCart`, `formatNutrientValue`, `fetchFoodsByCategory`
- **Funcoes pequenas**: cada funcao deve ter uma unica responsabilidade. Se precisa de comentario explicando o que faz, o nome esta ruim
- **Sem numeros magicos**: extrair constantes nomeadas (ex: `const MAX_SEARCH_RESULTS = 20`)

## Comandos uteis

```bash
npm run dev              # Dev server (porta 3000)
npm run build            # Build de producao
npm run lint             # ESLint
npm run test:e2e         # Testes E2E (Playwright)
npm run test:e2e:ui      # Playwright com UI interativa
```
