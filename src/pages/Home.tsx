import { HeroSlider } from '@/sections/HeroSlider'
import { TwoSides } from '@/sections/TwoSides'
import { NumberedRows } from '@/sections/NumberedRows'
import { HowItWorks } from '@/sections/HowItWorks'
import { CardRail } from '@/sections/CardRail'
import { YearGrid } from '@/sections/YearGrid'
import { PlansTeaser } from '@/sections/Pricing'
import { PhotoCTA } from '@/sections/PhotoCTA'
import { Prop } from '@/components/Prop'
import { CTA, home, homeRail, homeRailTabs, homeRows, ROUTES, sides } from '@/lib/content'
import { useTitle } from '@/lib/useTitle'

export default function Home() {
  useTitle('The verified record for Indian startups')
  return (
    <>
      <HeroSlider />
      <TwoSides
        id="sides"
        title={home.sides.title}
        text={home.sides.text}
        sides={sides}
        prop={<Prop name="prop-stamp" rotate={12} drift={40} className="-top-10 right-4 w-[130px] 2xl:right-[-2rem]" />}
      />
      <NumberedRows id="problem" title={home.problem.title} text={home.problem.subtitle} rows={homeRows} prop="prop-papers" />
      <HowItWorks
        id="how"
        eyebrow={home.steps.eyebrow}
        title={home.steps.title}
        text={home.steps.text}
        steps={home.steps.items}
        primary={{ label: CTA.start, to: ROUTES.login }}
        secondary={{ label: CTA.score, to: ROUTES.check }}
        investor={home.steps.investor}
      />
      <CardRail id="features" title={home.solution.title} text={home.solution.subtitle} cards={homeRail} tabs={homeRailTabs} />
      <YearGrid />
      <PlansTeaser />
      <PhotoCTA
        photo="closing" video="/videos/closing.mp4"
        title={home.closing.title}
        text={home.closing.subtitle}
        primary={{ label: CTA.start, to: ROUTES.login }}
        secondary={{ label: CTA.score, to: ROUTES.check }}
      />
    </>
  )
}
