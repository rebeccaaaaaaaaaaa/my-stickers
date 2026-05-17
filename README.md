# World Cup Sticker Manager

Um aplicativo frontend moderno e profissional para gerenciar uma coleção de figurinhas da Copa do Mundo, com suporte a trocas entre usuários e persistência local.

<img src="./image.png"/>

## Funcionalidades Principaís

### Dashboard
- Resumo geral da coleção
- Estatísticas visuais
- Progresso de conclusao do aAlbum
- Busca rápida de figurinhas
- Acoes rápidas para seções principaís

### Album Completo
- Visualização organizada por grupos (A-H)
- Filtros inteligentes
- Status visual de cada figurinha
- Interações suaves e animadas

### Minhas Repetidas
- Gerenciamento de figurinhas repetidas
- Controle de quantidade
- Visualização rápida para trocas
- Busca integrada

### Figurinhas Desejadas
- Lista de figurinhas faltando
- Filtros por seleção/país
- Contador de progresso
- Busca avancada

### Sugestões de Troca
- Análise automatica de compatibilidade
- Sugestões de troca inteligentes
- Sistema de visualização de trocas
- Simulação de troca com outros colecionadores

## Stack Tecnico

- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estatica
- **Vite** - Build tool moderno
- **Chakra UI** - Design System
- **Framer Motion** - Animações fluidas
- **Zustand** - Gerenciamento de estado
- **React Router** - Navegação
- **localStorage/IndexedDB** - Persistência local

##  Estrutura do Projeto

```
src/
 components/          # Componentes reutilizáveis
    StickerCard.tsx
    AlbumGrid.tsx
    CollectionStats.tsx
    SearchBar.tsx
    FilterTabs.tsx
    TradeSuggestionCard.tsx
    Layout.tsx
    index.ts
 pages/              # Páginas da aplicação
    Dashboard.tsx
    Album.tsx
    Duplicates.tsx
    Wanted.tsx
    Trades.tsx
    index.ts
 store/             # Gerenciamento de estado (Zustand)
    collectionStore.ts
 types/             # Tipos TypeScript
    index.ts
 mocks/             # Dados mockados
    stickers.ts
 theme/             # Tema Chakra UI customizado
    index.ts
 App.tsx            # Componente principal
 main.tsx           # Ponto de entrada
```

##  Como Executar

### Requisitos
- Node.js 16+
- npm ou yarn

### Instalao

```bash
# 1. Instalar dependncias
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Abrir no navegador (ser aberto automaticamente)
# Acesso: http://localhost:5173
```

### Build para Produo

```bash
npm run build

# Preview da build
npm run preview
```

##  Características de Design

### Visual Moderno
- Glassmorphism leve
- Gradientes discretos
- Sombras suaves e naturais
- Cards premium com efeitos hover

### Responsividade
- Mobile-first approach
- Breakpoints inteligentes
- Touch-friendly interactions
- Experiência perfeita em tablets e desktop

### Animaes
- Transições fluidas com Framer Motion
- Micro-interações deliciosas
- Efeitos de entrada/saída
- Animaes de estado

### Temas
- Modo claro (light)
- Modo escuro (dark)
- Alternância suave
- Persistncia de preferncia

##  Persistncia de Dados

Todos os dados so salvos automaticamente em:
- **localStorage** - Para dados simples (preferências, coleção)
- **IndexedDB** - Pronto para dados maiores (expansão futura)

A coleção persiste entre sessões do navegador!

##  Como Usar

### Gerenciar Figurinhas
1. Clique em uma figurinha para ciclar entre estados:
   -  Faltante   Possue   Repetida   Faltante

### Controlar Repetidas
- Use os botões +/- para ajustar a quantidade de repetidas
- Marque figurinhas para possíveis trocas

### Buscar Figurinhas
- Use a barra de busca para procurar por:
  - Nome do jogador
  - Nmero da figurinha
  - Pas/Seleo

### Explorar Trocas
- Visualize sugestes automáticas de troca
- Veja o que voc oferece e o que recebe
- Aceite ou recuse trocas propostas

##  Roadmap (Futuro)

- [ ] Integrao com backend real
- [ ] Autenticao de usurios
- [ ] Sistema de trading em tempo real
- [ ] Social features (amigos, comunidade)
- [ ] Notificaes push
- [ ] App mobile (React Native)
- [ ] Suporte a mltiplos lbuns
- [ ] Sistema de pontuao/gamificao
- [ ] Filtros avançados e salvveis
- [ ] Histrico de trocas

##  Suporte

Navegadores suportados:
- Chrome/Edge (recomendado)
- Firefox
- Safari
- Qualquer navegador Chromium moderno

##  Licena

Este projeto  um MVP e est disponvel para uso educacional e de demonstrao.

---

Desenvolvido com  por colecionadores de figurinhas.
