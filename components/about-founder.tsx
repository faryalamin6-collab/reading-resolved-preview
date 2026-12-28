import { Award } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const credentials = [
  "Orton Gillingham Certified",
  "Structured Word Inquiry Coach",
  "NLP Life Coach",
]

const path = [
  "Montessori education",
  "Educational leadership",
  "Specialist literacy intervention",
  "Life coaching and personal development",
]

export function AboutFounder() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>Meet our founder</Eyebrow>
          <div>
            <Heading tone="teal" className="text-5xl md:text-6xl">Sakina Khan</Heading>
            <p className="mt-1 text-base font-semibold text-[#007f8b]">
              Educator, dyslexia interventionist and founder
            </p>
          </div>
          <p className="text-lg leading-relaxed text-[#4a5a5e]">
            In more than 25 years in education, Sakina has watched brilliant
            children doubt themselves when reading doesn&rsquo;t come easily, and
            seen what changes when someone recognizes the child beyond the
            struggle. That belief is why she founded Reading Resolved.
          </p>
          <p className="text-lg leading-relaxed text-[#4a5a5e]">
            The Orton Gillingham Approach is at the heart of her intervention work,
            enriched by Structured Word Inquiry. Alongside it, she offers academic
            coaching and educational consultancy, helping students build the
            skills to find their way through school and beyond.
          </p>
          <p className="text-lg leading-relaxed text-[#4a5a5e]">
            Over time she saw that not every barrier is academic. Hidden patterns,
            expectations and limiting beliefs can hold a child back too, which led
            her into life coaching.
          </p>
          <blockquote className="border-l-4 border-[#00A7B7] pl-5 text-lg font-medium italic leading-relaxed text-[#14262b]">
            &ldquo;Learning to read can change a child&rsquo;s academic journey. But
            learning to believe in themselves can change so much more.&rdquo;
          </blockquote>
        </div>

        <aside className="flex flex-col gap-8 self-start rounded-[2rem] bg-[#00A7B7]/[0.06] p-8 lg:sticky lg:top-28">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#007f8b]">
              Credentials
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              {credentials.map((c) => (
                <li key={c} className="flex items-center gap-3 text-base font-semibold text-[#14262b]">
                  <Award className="h-5 w-5 shrink-0 text-[#00A7B7]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#007f8b]">
              Her path
            </p>
            <ol className="mt-4 flex flex-col gap-3">
              {path.map((p, i) => (
                <li key={p} className="flex items-center gap-3 text-base text-[#4a5a5e]">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00A7B7] text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  {p}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </section>
  )
}
