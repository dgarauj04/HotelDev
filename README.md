# HotelDev - Frontend

Aplicação frontend de uma plataforma de viagens de luxo, desenvolvida com React e TailwindCSS v4.

## Funcionalidades

- **Página Inicial**: Apresentação dos hotéis e pacotes em destaque
- **Hotéis**: Listagem com filtros por preço, avaliação e cidade
- **Pacotes**: Pacotes de viagens exclusivos com filtros
- **Detalhes**: Visualização completa com mapa (Leaflet) e avaliações
- **Design Responsivo**: Interface adaptável para desktop e mobile

## Tecnologias

- React 19
- TailwindCSS 4 (CSS-first config)
- Vite
- React Router DOM
- Radix UI (componentes)
- Leaflet (mapas)
- shadcn/ui (design system)

## Screenshots

### Página Inicial
![Home](images/home.png)

### Hotéis
![Hotéis](images/hoteis.png)

### Pacotes
![Pacotes](images/pacotes.png)

## Como Executar

```bash
cd frontend
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Estrutura

```
frontend/
├── src/
│   ├── components/     # Componentes reutilizáveis
│   ├── components/ui/  # Componentes shadcn/ui
│   ├── pages/          # Páginas da aplicação
│   ├── utils/          # Utilitários
│   └── data/           # Dados mockados
├── public/
└── dist/               # Build de produção
```

## Scripts Disponíveis

- `dev` - Servidor de desenvolvimento
- `build` - Build de produção
- `preview` - Preview do build
- `lint` - Verificação com ESLint
