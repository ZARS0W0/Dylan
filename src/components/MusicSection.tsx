import { motion } from 'framer-motion'
import { Music, Play, Waves } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function MusicSection() {
  const tracks = [
    { id: 1, title: 'Track 1', genre: 'Electronic' },
    { id: 2, title: 'Track 2', genre: 'Ambient' },
    { id: 3, title: 'Track 3', genre: 'Experimental' },
    { id: 4, title: 'Track 4', genre: 'Cinematic' },
  ]

  return (
    <section id="music" className="relative min-h-screen py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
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
              Music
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
            Composing soundscapes that evoke emotion and imagination
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {tracks.map((track, index) => (
              <motion.div
                key={track.id}
                className="group relative aspect-square overflow-hidden glass border border-white/10 hover:border-white/20 transition-all duration-500"
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                  <motion.div
                    className="mb-6 relative"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Music className="w-14 h-14 text-white/80 group-hover:text-white transition-colors" />
                    <Waves className="w-6 h-6 text-white/30 absolute -top-1 -right-1" />
                  </motion.div>
                  <h3 className="text-lg font-light mb-3 text-white tracking-wide" style={{ fontFamily: 'serif' }}>{track.title}</h3>
                  <div className="px-3 py-1 border border-white/20 glass mb-8">
                    <p className="text-xs text-white/60 font-light tracking-wider uppercase">{track.genre}</p>
                  </div>
                  <Button
                    size="icon"
                    className="bg-white text-black hover:bg-white/90 border-0"
                    variant="outline"
                  >
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

