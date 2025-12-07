# Animated Art Gallery Integration

## Overview

The animated art gallery component has been successfully integrated into the portfolio. This component displays art pieces in an elegant, animated carousel format.

## Component Location

- **Component**: `src/components/ui/animated-art-gallery.tsx`
- **Usage**: Integrated into `src/components/ArtSection.tsx`

## Features

- **Animated Transitions**: Smooth transitions between art pieces with rotation and scale effects
- **Auto-play**: Automatically cycles through art pieces every 5 seconds
- **Manual Navigation**: Previous/Next buttons for manual control
- **Word-by-word Animation**: Description text animates word by word for a polished effect
- **Responsive Design**: Works beautifully on all screen sizes
- **Dark Theme**: Styled to match the portfolio's dark theme with purple accents

## Dependencies

All required dependencies are already in `package.json`:
- `framer-motion` - For animations
- `lucide-react` - For icons (ChevronLeft, ChevronRight)

## Usage

The component is already integrated into the Art Section. To customize:

1. **Update Art Pieces**: Edit the `artPieces` array in `src/components/ArtSection.tsx`
2. **Change Images**: Update the `src` URLs to your actual artwork images
3. **Modify Descriptions**: Update the `description` field for each piece
4. **Adjust Auto-play**: Set `autoplay={false}` to disable auto-cycling

## Art Piece Structure

```typescript
type ArtPiece = {
  title: string;        // Artwork title
  category: string;     // Category (e.g., "Digital Art", "Abstract")
  description?: string; // Optional description
  src: string;          // Image URL
};
```

## Example

```tsx
<AnimatedArtGallery 
  artPieces={artPieces} 
  autoplay={true} 
/>
```

## Styling

The component uses:
- Glass morphism effects (`glass` utility class)
- Purple gradient accents
- Smooth hover transitions
- Dark theme colors

## Notes

- Images are loaded from Unsplash by default - replace with your actual artwork
- The component handles empty arrays gracefully
- All animations are optimized for performance

