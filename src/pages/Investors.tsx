import { PhotoHero } from '@/sections/PhotoHero'
import { NumberedRows } from '@/sections/NumberedRows'
import { CardRail } from '@/sections/CardRail'
import { TwoSides } from '@/sections/TwoSides'
import { FAQ } from '@/sections/FAQ'
import { PhotoCTA } from '@/sections/PhotoCTA'
import { CTA, home, investors, ROUTES, sides, toRail, toRows } from '@/lib/content'
import { useTitle } from '@/lib/useTitle'

export default function Investors() {
  useTitle('For investors')
  const v = investors
  // Same photo as the investor slide of the home hero
  const heroPhoto = home.hero.slides.find((s) => s.key === 'investors')!
  const tools = v.features.cards.map((c, i) => ({
    label: `Tool ${String(i + 1).padStart(2, '0')}`,
    title: c.title,
    text: c.text,
    icon: c.icon,
    asset: c.asset,
    muted: i % 4 === 3,
  }))
  return (
    <>
      <PhotoHero
        photo={heroPhoto.photo}
        alt={heroPhoto.alt}
        imgPos={heroPhoto.imgPos}
        title={v.hero.title}
        subtitle={v.hero.subtitle}
        primary={{ label: CTA.investorFree, to: ROUTES.login }}
        secondary={{ label: 'See the tools', to: '/investors#tools' }}
        checks={v.hero.checks}
      />
      <NumberedRows title={v.problem.title} text={v.problem.subtitle} rows={toRows(v.problem.cards)} prop="prop-papers" />
      <CardRail title={v.solution.title} text={v.solution.subtitle} cards={toRail(v.solution.cards).map((c) => ({ ...c, label: 'For investors', meta: 'Free' }))} />
      <CardRail id="tools" title={v.features.title} text={v.features.subtitle} cards={tools} />
      <TwoSides title="Bring your founders with you" text="Invite the startups you back. They keep their papers checked and current, and you see every filing status in one place." sides={[sides[1], sides[0]]} />
      <FAQ />
      <PhotoCTA
        title="See your startups, already checked."
        text="Investor accounts are free. Sign in with Google or your work email and add the startups you back."
        primary={{ label: CTA.investorFree, to: ROUTES.login }}
        share={false}
        photo="card-dashboard"
      />
    </>
  )
}
