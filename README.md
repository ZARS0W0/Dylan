# Dylan - Artist Portfolio

A modern, minimalistic, and professional portfolio website for Dylan showcasing art, animation, and music. Built with React, TypeScript, Three.js, Tailwind CSS, and shadcn/ui components.

## Features

- **Interactive 3D Background**: Animated Three.js scene with floating shapes and stars
- **Smooth Animations**: Framer Motion animations for a polished user experience
- **Minimalistic Design**: Clean, professional UI with Tailwind CSS
- **TypeScript**: Full type safety throughout the codebase
- **shadcn/ui Components**: Professional, accessible UI components
- **Responsive Design**: Works beautifully on all devices
- **Three Main Sections**:
  - Art Gallery
  - Animation Portfolio
  - Music Collection

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Three.js** - 3D graphics and animations
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Lucide React** - Beautiful icon library
- **Vite** - Build tool and dev server

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   │   ├── button.tsx
│   │   └── animated-hero.tsx
│   ├── blocks/                # Complex components
│   │   └── scroll-expansion-hero.tsx
│   ├── ThreeBackground.tsx    # 3D background scene
│   ├── Navigation.tsx          # Navigation bar
│   ├── Hero.tsx               # Hero section
│   ├── ArtSection.tsx         # Art gallery
│   ├── AnimationSection.tsx   # Animation portfolio
│   └── MusicSection.tsx       # Music collection
├── lib/
│   └── utils.ts               # Utility functions
├── App.tsx                    # Main app component
├── main.tsx                   # Entry point
└── index.css                  # Global styles with Tailwind
```

## shadcn/ui Setup

This project uses shadcn/ui components. The components are located in `src/components/ui/`. To add more shadcn/ui components, you can use the shadcn CLI:

```bash
npx shadcn-ui@latest add [component-name]
```

## Customization

- Replace placeholder content in each section with your actual work
- Modify Tailwind classes to customize colors and styling
- Add your images/videos/audio files to the respective sections
- Customize the Three.js background in `ThreeBackground.tsx`
- Update theme colors in `tailwind.config.js` and `src/index.css`

## Available Components

- **Animated Hero**: Animated text hero component with rotating titles
- **Scroll Expansion Hero**: Interactive scroll-to-expand media component
- **Button**: shadcn/ui button component with multiple variants

## License

MIT
