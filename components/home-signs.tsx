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
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Heading className="text-5xl md:text-6xl">
            What are you noticing in your child&apos;s learning?
          </Heading>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {signs.map((s) => (
            <li
              key={s}
              className="flex items-start gap-4 rounded-2xl bg-[#00A7B7]/[0.06] p-5"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00A7B7] text-white">
                <Check className="h-4 w-4" />
              </span>
              <span className="text-base font-medium text-[#14262b]">{s}</span>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-lg font-semibold text-[#14262b]">
          If you nodded along, a free consultation is the best place to start.
        </p>
      </div>
    </section>
  )
}
