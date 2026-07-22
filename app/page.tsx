import { TopBar } from '@/components/top-bar'
import { Hero } from '@/components/home/hero'
import { InfoSection } from '@/components/home/info-section'
import { HealthDataSection } from '@/components/home/health-data-section'
import { CampaignsSection } from '@/components/home/campaigns-section'
import { HealthMap } from '@/components/home/health-map'
import { AboutSection } from '@/components/home/about-section'
import { FooterCta } from '@/components/home/footer-cta'

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      <TopBar />
      <main className="flex-1">
        <Hero />
        <InfoSection />
        <HealthDataSection />
        <CampaignsSection />
        <HealthMap />
        <AboutSection />
        <FooterCta />
      </main>
    </div>
  )
}
