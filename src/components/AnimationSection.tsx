import { motion } from 'framer-motion'
import { Film, PlayCircle, Zap } from 'lucide-react'

export default function AnimationSection() {
  const animations = [
    { id: 1, title: 'Character Animation', type: '2D', icon: PlayCircle },
    { id: 2, title: 'Motion Graphics', type: 'Motion', icon: Zap },
    { id: 3, title: '3D Animation', type: '3D', icon: Film },
    { id: 4, title: 'Short Film', type: 'Film', icon: Film },
  ]

  return (
    <section id="animation" className="relative min-h-screen py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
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
              Animation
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
            Bringing stories to life through motion and visual narrative
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
            {animations.map((animation, index) => {
              const IconComponent = animation.icon
              return (
                <motion.div
                  key={animation.id}
                  className="group relative aspect-video overflow-hidden glass border border-white/10 hover:border-white/20 transition-all duration-500"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, scale: 0.95 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                    <motion.div
                      className="mb-6"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <IconComponent className="w-16 h-16 text-white/80 group-hover:text-white transition-colors" />
                    </motion.div>
                    <h3 className="text-xl font-light mb-4 text-white tracking-wide" style={{ fontFamily: 'serif' }}>{animation.title}</h3>
                    <div className="px-4 py-1.5 border border-white/20 glass">
                      <p className="text-xs text-white/60 font-light tracking-wider uppercase">{animation.type}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

