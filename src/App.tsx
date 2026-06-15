import { AboutSection } from '@/components/sections/AboutSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { HeroSection } from '@/components/sections/HeroSection'

export default function App() {
  return (
    <main className="ambient-page min-h-screen">
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
    </main>
  )
}