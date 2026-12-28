import type { Metadata } from "next"
import { Star } from "lucide-react"
import { bebas, montserrat } from "@/components/home-fonts"
import { Eyebrow, Heading } from "@/components/home-ui"
import { PageHero, TrustStrip } from "@/components/rr-shared"
import { HomeClosing } from "@/components/home-closing"
import { StickyCTA } from "@/components/sticky-cta"
import { stories } from "@/lib/stories"

export const metadata: Metadata = {
  title: "Success Stories | Reading Resolved",
  description:
    "Parents share how Reading Resolved helped their children with dyslexia, reading, spelling and confidence. Family stories and progress, in their own words.",
}

// Three journeys, told from what each parent wrote in their review.
const journeys = [
  {
    name: "Judith's daughter",
    start: "At 8, she could only read very simple books meant for younger children, and couldn’t remember simple words she had seen several times before.",
    support: "A reading assessment with Sakina, then Orton Gillingham sessions, two hours a week.",
    result: "A year later, she was almost finished her first chapter book of over 100 pages, by choice.",
    source: "Judith Versloot, PhD",
  },
  {
    name: "Susan's daughter",
    start: "At 10, after several tutors, she strongly resisted reading and became frustrated quickly.",
    support: "Sessions with Sakina, moving at her own pace.",
    result: "Within months she wrote her own party plan that her mother could read, and read her birthday card on her own.",
    source: "Susan White",
  },
  {
    name: "Arshia's son",
    start: "Diagnosed with a learning disability in grade 3. One on one tutoring and Kumon had not helped.",
    support: "Orton Gillingham with Sakina, starting from the basics.",
    result: "He went from struggling to pass to writing sentences and doing well at school. Today he is in college.",
    source: "Arshia Khalid",
  },
]

function Stars() {
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  )
}

export default function SuccessStoriesPage() {
  return (
    <>
      <main
        className={`${bebas.variable} ${montserrat.variable} min-h-screen bg-white font-[family-name:var(--font-rr-body)] text-[#14262b]`}
      >
        <PageHero
          image="/images/stories-hero.jpg"
          imageAlt="A smiling girl reading a book with her mother"
          imagePosition="center"
          eyebrow="Success stories"
          title="Family experiences"
          accent="and student progress."
          text="What parents and educators say about working with Reading Resolved, in their own words."
        />
        <TrustStrip />

        {/* Journeys */}
        <section className="bg-white pb-20 pt-10 lg:pb-24 lg:pt-14">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>Progress over time</Eyebrow>
              <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Three journeys</Heading>
              <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
                Where each child started, the support they had, and what changed.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {journeys.map((j) => (
                <article key={j.name} className="flex flex-col rounded-3xl bg-[#00A7B7]/[0.06] p-8">
                  <Heading as="h3" className="text-3xl">{j.name}</Heading>
                  <dl className="mt-5 flex flex-1 flex-col gap-4">
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-[0.15em] text-[#007f8b]">Starting point</dt>
                      <dd className="mt-1 text-base leading-relaxed">{j.start}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-[0.15em] text-[#007f8b]">Support</dt>
                      <dd className="mt-1 text-base leading-relaxed">{j.support}</dd>
                    </div>
                    <div className="rounded-2xl bg-white p-5">
                      <dt className="text-xs font-bold uppercase tracking-[0.15em] text-[#007f8b]">What changed</dt>
                      <dd className="mt-1 text-base font-semibold leading-relaxed">{j.result}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 text-base text-[#4a5a5e]">From the review by {j.source}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* All reviews */}
        <section className="bg-[#00A7B7]/[0.06] py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>In their own words</Eyebrow>
              <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">What families say</Heading>
            </div>
            <div className="mt-12 gap-6 md:columns-2 lg:columns-3">
              {stories.map((s) => (
                <figure
                  key={s.author}
                  className="mb-6 flex break-inside-avoid flex-col gap-4 rounded-3xl bg-white p-7 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Stars />
                    <span className="rounded-full bg-[#00A7B7]/10 px-3 py-1 text-xs font-semibold text-[#007f8b]">
                      {s.tag}
                    </span>
                  </div>
                  <blockquote className="text-lg font-semibold leading-snug">
                    &ldquo;{s.highlight}&rdquo;
                  </blockquote>
                  <details className="group">
                    <summary className="cursor-pointer list-none text-sm font-bold text-[#007f8b] hover:underline">
                      <span className="group-open:hidden">Read the full review</span>
                      <span className="hidden group-open:inline">Hide the full review</span>
                    </summary>
                    <div className="mt-3 flex flex-col gap-3">
                      {s.text.split("\n\n").map((p, i) => (
                        <p key={i} className="text-base leading-relaxed text-[#4a5a5e]">
                          {p}
                        </p>
                      ))}
                    </div>
                  </details>
                  <figcaption className="text-base font-semibold text-[#007f8b]">{s.author}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <HomeClosing />
      </main>
      <StickyCTA />
    </>
  )
}
