import { Ear, Map, Search } from "lucide-react"
import { BookButton, Eyebrow, Heading } from "./home-ui"

const steps = [
  {
    icon: Ear,
    title: "Tell us about your child",
    text: "Share your concerns and what you’ve already tried.",
  },
  {
    icon: Search,
    title: "Explore the options",
    text: "Talk through which support may suit your child.",
  },
  {
    icon: Map,
    title: "Plan the next step",
    text: "Leave knowing exactly how to get started.",
  },
]

export function HomeSteps() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Getting started</Eyebrow>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Your free consultation</Heading>
          <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
            A free 30 minute call. Clarity, not pressure.
          </p>
        </div>
        <ol className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="rr-lift relative flex items-center gap-5 rounded-3xl bg-[#00A7B7]/[0.06] p-5 md:flex-col md:items-start md:p-8">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#00A7B7] text-white">
                <s.icon className="h-8 w-8" />
              </div>
              <div>
                <Heading as="h3" className="text-3xl">
                  <span className="text-[#00A7B7]">{i + 1}.</span> {s.title}
                </Heading>
                <p className="mt-2 text-base leading-relaxed text-[#4a5a5e]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-12 max-w-2xl text-center text-lg leading-relaxed text-[#14262b]">
          Many parents say this conversation alone lifts a huge weight off
          their shoulders. Even if we don&apos;t end up working together,
          you&apos;ll leave with clarity.
        </p>
        <div className="mt-8 text-center">
          <BookButton />
        </div>
      </div>
    </section>
  )
}
