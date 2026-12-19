import { PhotoHero } from '@/sections/PhotoHero'
import { NumberedRows } from '@/sections/NumberedRows'
import { CardRail } from '@/sections/CardRail'
import { YearGrid } from '@/sections/YearGrid'
import { Pricing } from '@/sections/Pricing'
import { FAQ } from '@/sections/FAQ'
import { PhotoCTA } from '@/sections/PhotoCTA'
import { CTA, founders, home, ROUTES, toRail, toRows } from '@/lib/content'
import { useTitle } from '@/lib/useTitle'

export default function Founders() {
  useTitle('For startups')
  const f = founders
  // Same photo as the startup slide of the home hero, so the flow from home to here stays continuous
  const heroPhoto = home.hero.slides.find((s) => s.key === 'startups')!
  const tools = f.features.cards.map((c, i) => ({
    label: `Tool ${String(i + 1).padStart(2, '0')}`,
    title: c.title,
    text: c.text,
    icon: c.icon,
    asset: c.asset,
    note: c.note,
    muted: i % 4 === 3,
  }))
  return (
    <>
      <PhotoHero
        photo={heroPhoto.photo}
        alt={heroPhoto.alt}
        imgPos={heroPhoto.imgPos}
        title={f.hero.title}
        subtitle={f.hero.subtitle}
        primary={{ label: CTA.startup, to: ROUTES.login }}
        secondary={{ label: CTA.score, to: ROUTES.check }}
        checks={f.hero.checks}
      />
      <NumberedRows title={f.problem.title} text={f.problem.subtitle} rows={toRows(f.problem.cards)} prop="prop-papers" />
      <CardRail title={f.solution.title} text={f.solution.subtitle} cards={toRail(f.solution.cards)} />
      <CardRail title={f.features.title} text={f.features.subtitle} cards={tools} />
      <YearGrid />
      <Pricing />
      <FAQ />
      <PhotoCTA
        photo="aud-founders"
        title="Find out if your startup is ready for investors."
        text="The readiness score is free and takes about 10 minutes. You get a score and the gaps to fix first."
        primary={{ label: CTA.score, to: ROUTES.check }}
        secondary={{ label: CTA.startup, to: ROUTES.login }}
      />
    </>
  )
}
