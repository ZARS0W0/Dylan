# Setup Instructions

## Initial Setup

1. **Install all dependencies:**
   ```bash
   npm install
   ```

   This will install:
   - React, TypeScript, and Vite
   - Three.js and React Three Fiber
   - Tailwind CSS and PostCSS
   - shadcn/ui dependencies (Radix UI, class-variance-authority, etc.)
   - Lucide React icons
   - Framer Motion

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

The project now follows shadcn/ui conventions:

- **`src/components/ui/`** - shadcn/ui components (Button, etc.)
- **`src/components/blocks/`** - Complex reusable components
- **`src/lib/utils.ts`** - Utility functions (cn helper for Tailwind)
- **`tailwind.config.js`** - Tailwind configuration with shadcn/ui theme
- **`src/index.css`** - Global styles with Tailwind directives and CSS variables

## What's New

### TypeScript
- All components converted to TypeScript (.tsx)
- Full type safety throughout the codebase
- TypeScript configuration in `tsconfig.json`

### Tailwind CSS
- Utility-first styling
- Minimalistic, clean design
- Responsive breakpoints
- Dark mode support (via CSS variables)

### shadcn/ui Components
- Button component with variants
- Animated Hero component
- Scroll Expansion Hero component
- All components are accessible and customizable

### Design Improvements
- Clean, minimalistic aesthetic
- Professional typography
- Smooth animations
- Better spacing and layout
- Consistent color scheme

## Customization

### Colors
Edit `src/index.css` to change the color scheme via CSS variables.

### Components
All components use Tailwind classes and can be easily customized.

### Adding shadcn/ui Components
```bash
npx shadcn-ui@latest add [component-name]
```

## Notes

- The CSS warnings about `@tailwind` and `@apply` are normal and can be ignored
- TypeScript errors about missing modules will resolve after `npm install`
- The project is ready to use once dependencies are installed

