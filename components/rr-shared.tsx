import { CalendarCheck, ClipboardList, MessagesSquare } from "lucide-react"
import { BookButton, Eyebrow, Heading, MessageButton } from "./home-ui"

// Shared pieces for the inner pages: a simple page hero, the trust strip and
// the "what happens next" consultation steps.

export function PageHero({
  eyebrow,
  title,
  accent,
  text,
  children,
}: {
  eyebrow: string
  title: string
  accent?: string
  text: string
  children?: React.ReactNode
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-6 pb-14 pt-10 text-center lg:pb-20 lg:pt-16">
        <p className="mx-auto w-fit rounded-full bg-[#00A7B7]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b]">
          {eyebrow}
        </p>
        <Heading as="h1" className="mt-6 text-[2.5rem] sm:text-6xl md:text-7xl">
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-[#00A7B7]">{accent}</span>
            </>
          )}
        </Heading>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#4a5a5e] sm:text-lg">
          {text}
        </p>
        {children ?? (
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BookButton />
            <MessageButton />
          </div>
        )}
      </div>
    </section>
  )
}

const trust = [
  { value: "25+", label: "Years of experience" },
  { value: "773", label: "Families supported" },
  { value: "5.0", label: "Google rating" },
  { value: "1 on 1", label: "Every session" },
]

export function TrustStrip() {
  return (
    <section className="bg-white pb-6">
      <div className="mx-auto max-w-5xl px-6">
        <ul className="grid grid-cols-2 gap-4 rounded-[2rem] bg-[#00A7B7]/[0.06] p-6 sm:p-8 md:grid-cols-4">
          {trust.map((t) => (
            <li key={t.label} className="text-center">
              <p className="font-[family-name:var(--font-rr-heading)] text-5xl text-[#00A7B7]">
                {t.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#4a5a5e]">{t.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const steps = [
  {
    icon: CalendarCheck,
    title: "Book a free call",
    text: "Pick a time that suits you, then tell us about your child and what you have already tried.",
  },
  {
    icon: MessagesSquare,
    title: "Talk it through",
    text: "We explain which support may suit your child and answer your questions about sessions and fees.",
  },
  {
    icon: ClipboardList,
    title: "Get a clear plan",
    text: "If you decide to go ahead, we find out where your child is now and match them with the right specialist.",
  },
]

export function ConsultSteps({ tinted = false }: { tinted?: boolean }) {
  return (
    <section className={`py-20 lg:py-24 ${tinted ? "bg-[#00A7B7]/[0.06]" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Getting started</Eyebrow>
          <Heading className="mt-3 text-5xl md:text-6xl">What happens next</Heading>
          <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
            Every family starts with a free consultation. No pressure, and no
            diagnosis needed.
          </p>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={`rounded-3xl p-8 ${tinted ? "bg-white" : "bg-[#00A7B7]/[0.06]"}`}
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00A7B7] text-white">
                  <s.icon className="h-6 w-6" />
                </span>
                <span className="font-[family-name:var(--font-rr-heading)] text-5xl text-[#00A7B7]/30">
                  {i + 1}
                </span>
              </div>
              <Heading as="h3" className="mt-5 text-3xl">
                {s.title}
              </Heading>
              <p className="mt-2 text-base leading-relaxed text-[#4a5a5e]">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <BookButton />
        </div>
      </div>
    </section>
  )
}

