import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const steps = [
  { title: "Understand", text: "We learn how your child thinks and where the gaps are." },
  { title: "Personalize", text: "We set clear goals that fit your child." },
  { title: "Teach", text: "Structured, explicit lessons, one step at a time." },
  { title: "Monitor", text: "We review progress and adjust as your child grows." },
]

export function HomeApproach() {
  return (
    <section className="bg-[#00A7B7] py-20 text-white lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            Our approach
          </p>
          <Heading className="text-5xl text-white md:text-6xl">
            More than extra lessons. A different way to learn.
          </Heading>
          <p className="text-lg leading-relaxed text-white/90">
            When a child struggles with reading, more practice alone may not
            address the underlying difficulty. Our specialists work on the
            foundational skills a child needs to become a more independent
            learner.
          </p>
          <Link
            href="/programs"
            className="inline-flex w-fit items-center gap-2 text-base font-bold text-white hover:underline"
          >
            Discover our approach
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-3xl bg-white/10 p-6">
              <span className="font-[family-name:var(--font-rr-heading)] text-4xl text-white/50">
                0{i + 1}
              </span>
              <Heading as="h3" className="mt-1 text-3xl text-white">
                {s.title}
              </Heading>
              <p className="mt-2 text-base leading-relaxed text-white/90">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
