import { TopBar } from '@/components/top-bar'
import { Hero } from '@/components/home/hero'
import { InfoSection } from '@/components/home/info-section'
import { CampaignsSection } from '@/components/home/campaigns-section'
import { HealthMap } from '@/components/home/health-map'
import { FooterCta } from '@/components/home/footer-cta'

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      <TopBar />
      <main className="flex-1">
        <Hero />
        <InfoSection />
        <CampaignsSection />
        <HealthMap />
        <FooterCta />
      </main>
    </div>
  )
}
