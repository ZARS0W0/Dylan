import ThreeBackground from './components/ThreeBackground'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import ArtSection from './components/ArtSection'
import AnimationSection from './components/AnimationSection'
import MusicSection from './components/MusicSection'

function App() {
  return (
    <div className="relative w-full min-h-screen dark">
      <ThreeBackground />
      <Navigation />
      <Hero />
      <ArtSection />
      <AnimationSection />
      <MusicSection />
    </div>
  )
}

export default App

