import { CollectionsSection } from '#/components/home/collections-section'
import { HomeHeader } from '#/components/home/home-header'
import { HomeHero } from '#/components/home/home-hero'
import { LibrariesSection } from '#/components/home/libraries-section'
import { SamplesSection } from '#/components/home/samples-section'
import { SiteFooter } from '#/components/site-footer'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground antialiased">
      <HomeHeader />
      <main className="flex-1">
        <HomeHero />
        <SamplesSection />
        <LibrariesSection />
        <CollectionsSection />
      </main>
      <SiteFooter />
    </div>
  )
}
