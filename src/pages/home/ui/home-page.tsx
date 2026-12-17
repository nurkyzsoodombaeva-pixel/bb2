import { Brands } from '../../../widgets/brands'
import { Hero } from '../../../widgets/hero'
import { NewGoods } from '../../../widgets/new-goods'
import { SeasonCollections } from '../../../widgets/season-collections'
import { SiteFooter } from '../../../widgets/site-footer'
import { SiteHeader } from '../../../widgets/site-header'

export function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-black text-white">
      <SiteHeader />
      <Hero />
      <SeasonCollections />
      <NewGoods />
      <Brands />
      <SiteFooter />
    </main>
  )
}

