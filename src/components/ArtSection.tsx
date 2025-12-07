import { motion } from 'framer-motion'
import { AnimatedArtGallery } from '@/components/ui/animated-art-gallery'

export default function ArtSection() {
  const artPieces = [
    {
      title: 'Digital Dreams',
      category: 'Digital Art',
      description: 'A vibrant exploration of digital landscapes blending surreal colors with geometric precision. This piece represents the intersection of technology and artistic expression.',
      src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3',
    },
    {
      title: 'Abstract Flow',
      category: 'Abstract',
      description: 'Fluid movements captured in static form, exploring the boundaries between chaos and order. Each stroke tells a story of creative freedom.',
      src: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3',
    },
    {
      title: 'Neon Nights',
      category: 'Digital Art',
      description: 'A cyberpunk-inspired vision of urban landscapes illuminated by neon lights. This piece captures the energy of modern city life.',
      src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3',
    },
    {
      title: 'Cosmic Harmony',
      category: 'Concept Art',
      description: 'An otherworldly composition exploring the vastness of space and the beauty of cosmic phenomena. A journey through the stars.',
      src: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3',
    },
    {
      title: 'Minimalist Essence',
      category: 'Minimalism',
      description: 'Less is more. This piece strips away the unnecessary to reveal the pure essence of form and color. A meditation on simplicity.',
      src: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3',
    },
    {
      title: 'Color Symphony',
      category: 'Mixed Media',
      description: 'A harmonious blend of colors and textures creating a visual symphony. Each element works together to create a cohesive whole.',
      src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.0.3',
    },
  ]

  return (
    <section id="art" className="relative min-h-screen py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-8 mb-12">
            <div className="h-px w-24 bg-white/20" />
            <motion.h2
              className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-[0.1em] text-center text-white uppercase"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: 'serif' }}
            >
              Art Gallery
            </motion.h2>
            <div className="h-px w-24 bg-white/20" />
          </div>
          <motion.p
            className="text-sm sm:text-base text-white/40 text-center mb-20 max-w-2xl mx-auto font-light tracking-wide"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Exploring the boundaries of visual expression through digital and traditional mediums
          </motion.p>
          <AnimatedArtGallery artPieces={artPieces} autoplay={true} />
        </motion.div>
      </div>
    </section>
  )
}

