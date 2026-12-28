import { bebas, montserrat } from "@/components/home-fonts"
import { AboutIntro } from "@/components/about-intro"
import { AboutStory } from "@/components/about-story"
import { AboutMoments } from "@/components/about-moments"
import { AboutValues } from "@/components/about-values"
import { AboutFounder } from "@/components/about-founder"
import { AboutTeam } from "@/components/about-team"
import { AboutGallery } from "@/components/about-gallery"
import { HomeClosing } from "@/components/home-closing"
import { StickyCTA } from "@/components/sticky-cta"

export const metadata = {
  title: "About Reading Resolved | Sakina Khan and Our Specialists",
  description:
    "Meet Sakina Khan and the Reading Resolved team: experienced specialists in literacy intervention, academic support and Life & Emotional Coaching for children in Mississauga and online.",
}

export default function AboutPage() {
  return (
    <>
      <main
        className={`${bebas.variable} ${montserrat.variable} bg-white font-[family-name:var(--font-rr-body)] text-[#14262b]`}
      >
        <AboutIntro />
        <AboutStory />
        <AboutMoments />
        <AboutValues />
        <AboutFounder />
        <AboutTeam />
        <AboutGallery />
        <HomeClosing />
      </main>
      <StickyCTA />
    </>
  )
}
