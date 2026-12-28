import { Check } from "lucide-react"
import { Heading } from "./home-ui"

const signs = [
  "Guesses at unfamiliar words",
  "Reading feels slow, tiring or frustrating",
  "Spelling words just won't stick",
  "Avoids reading out loud or homework",
  "Has tried tutoring, but nothing has clicked",
  "Math facts and word problems cause worry",
]

export function HomeSigns() {
  return (
    <section className="overflow-hidden bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Heading tone="teal" className="text-5xl md:text-6xl">
            What are you noticing in your child&apos;s learning?
          </Heading>
        </div>
        <ul data-rr-group="" className="mt-10 grid gap-2 sm:grid-cols-2 sm:gap-3">
          {signs.map((s, i) => (
            <li
              key={s}
              className="rr-reveal rr-rise relative flex items-center gap-3 overflow-hidden rounded-xl bg-[#00A7B7]/[0.06] px-3 py-2.5"
              style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00A7B7] text-white">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <span className="text-base font-medium leading-snug text-[#14262b]">{s}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-lg font-semibold text-[#14262b]">
          If you nodded along, a free consultation is the best place to start.
        </p>
      </div>
    </section>
  )
}
