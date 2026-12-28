import { CalendarCheck, Layers, UserRound, UsersRound } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const points = [
  {
    icon: UserRound,
    title: "One on one sessions",
    text: "Every lesson is planned around your child's learning needs.",
  },
  {
    icon: UsersRound,
    title: "The same specialist",
    text: "Your child works with one specialist who gets to know them well.",
  },
  {
    icon: Layers,
    title: "Structured approaches",
    text: "Orton Gillingham and Structured Word Inquiry.",
  },
  {
    icon: CalendarCheck,
    title: "Progress every session",
    text: "We check your child's progress at every session.",
  },
]

export function HomeSpecialists() {
  return (
    <section className="overflow-hidden bg-[#00A7B7]/[0.06] py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>Dyslexia and literacy specialists</Eyebrow>
          <Heading tone="teal" className="text-5xl md:text-6xl">
            We teach the skills beneath the schoolwork
          </Heading>
          <p className="text-lg leading-relaxed text-[#4a5a5e]">
            Tutoring usually focuses on current schoolwork. Literacy
            intervention teaches the reading and spelling foundations
            underneath it, clearly and in order.
          </p>
          <p className="text-lg leading-relaxed text-[#4a5a5e]">
            We specialize in dyslexia and learning differences, for children
            from age 5. Your child doesn&rsquo;t need a dyslexia diagnosis to
            start.
          </p>
        </div>
        <ul className="flex flex-col gap-3">
          {points.map((p, i) => (
            <li
              key={p.title}
              className="rr-reveal relative flex items-center gap-4 overflow-hidden rounded-2xl bg-white px-4 py-3 shadow-sm shadow-[#14262b]/5"
              style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00A7B7] text-white">
                <p.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <Heading as="h3" className="text-2xl">
                  {p.title}
                </Heading>
                <p className="mt-1 text-base leading-snug text-[#4a5a5e]">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
