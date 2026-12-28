import type { Metadata } from "next"
import { bebas, montserrat } from "@/components/home-fonts"
import { Heading } from "@/components/home-ui"
import { PageHero } from "@/components/rr-shared"
import { HomeClosing } from "@/components/home-closing"
import { StickyCTA } from "@/components/sticky-cta"
import { FaqAccordion } from "@/components/faq-accordion"
import { faqGroups, faqs } from "@/lib/faq-data"

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Reading Resolved",
  description:
    "Answers to common questions about Reading Resolved: getting started, the free consultation, sessions, progress updates, fees and registration.",
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main
        className={`${bebas.variable} ${montserrat.variable} bg-white font-[family-name:var(--font-rr-body)] text-[#14262b]`}
      >
        <PageHero
          image="/images/faq-hero.jpg"
          imageAlt="A smiling girl holding a book by a sunny classroom window"
          imagePosition="center"
          eyebrow="Answers for parents"
          title="Frequently asked"
          accent="questions."
          text="Clear answers about how we work, what to expect and what it costs. If your question isn't here, we're happy to talk."
        >
          <nav aria-label="FAQ topics" className="mt-8 flex flex-wrap justify-center gap-2">
            {faqGroups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="rounded-full border-2 border-[#00A7B7] px-5 py-2 text-sm font-bold text-[#007f8b] transition hover:bg-[#00A7B7]/5"
              >
                {g.title}
              </a>
            ))}
          </nav>
        </PageHero>

        <section className="bg-[#00A7B7]/[0.06] py-20 lg:py-24">
          <div className="mx-auto flex max-w-3xl flex-col gap-16 px-6">
            {faqGroups.map((g) => (
              <div key={g.id} id={g.id} className="scroll-mt-24">
                <Heading tone="teal" className="text-4xl md:text-5xl">{g.title}</Heading>
                <div className="mt-6">
                  <FaqAccordion faqs={g.faqs} idPrefix={g.id} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <HomeClosing />
      </main>
      <StickyCTA />
    </>
  )
}
