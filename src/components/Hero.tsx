import { motion } from 'framer-motion'
import { ArrowDown, Mail, Minus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-6xl mx-auto text-center z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="inline-flex items-center gap-3 px-6 py-3 glass mb-12 text-xs tracking-[0.3em] uppercase text-white/60"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Minus className="w-3 h-3" />
          <span>Artist • Animator • Musician</span>
          <Minus className="w-3 h-3" />
        </motion.div>
        
        <motion.h1
          className="text-7xl sm:text-8xl lg:text-9xl xl:text-[12rem] font-light tracking-[0.05em] mb-8 text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          style={{ fontFamily: 'serif', letterSpacing: '0.1em' }}
        >
          DYLAN
        </motion.h1>
        
        <motion.div
          className="flex items-center justify-center gap-8 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="h-px w-24 bg-white/20" />
          <motion.p
            className="text-sm sm:text-base text-white/50 font-light tracking-[0.2em] uppercase"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            Creative Professional
          </motion.p>
          <div className="h-px w-24 bg-white/20" />
        </motion.div>
        
        <motion.p
          className="text-base sm:text-lg lg:text-xl text-white/40 mb-16 max-w-2xl mx-auto leading-relaxed font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Crafting immersive visual and auditory experiences through artistic expression
        </motion.p>
        
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <Button
            size="lg"
            className="gap-2 bg-white text-black hover:bg-white/90 border-0 rounded-none px-8 py-6 font-light tracking-wider uppercase text-xs"
            onClick={() => {
              const element = document.getElementById('art')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            View Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2 border-white/20 text-white hover:bg-white/5 hover:border-white/40 rounded-none px-8 py-6 font-light tracking-wider uppercase text-xs"
          >
            <Mail className="w-4 h-4" />
            Contact
          </Button>
        </motion.div>
      </motion.div>
      
      <motion.div
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-white/30"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
      >
        <ArrowDown className="w-5 h-5" />
      </motion.div>
    </section>
  )
}


