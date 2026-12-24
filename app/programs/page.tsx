import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, Calculator, Check, GraduationCap, Heart } from "lucide-react"
import { bebas, montserrat } from "@/components/home-fonts"
import { Eyebrow, Heading, BookButton, MessageButton } from "@/components/home-ui"
import { ConsultSteps, PageHero } from "@/components/rr-shared"
import { HomeClosing } from "@/components/home-closing"
import { StickyCTA } from "@/components/sticky-cta"

export const metadata: Metadata = {
  title: "Programs | Reading Resolved",
  description:
    "One on one literacy and dyslexia intervention, structured math, academic support with IEP and university admissions guidance, and emotional coaching. Online or in person in Mississauga.",
}

const overview = [
  {
    icon: BookOpen,
    title: "Literacy and Dyslexia Intervention",
    text: "Reading, spelling and writing, taught step by step.",
    meta: "45 minutes",
    anchor: "#dyslexia",
  },
  {
    icon: Calculator,
    title: "Structured Math",
    text: "Number sense and math facts for children who find math hard.",
    meta: "45 minutes",
    anchor: "#dyscalculia",
  },
  {
    icon: GraduationCap,
    title: "Academic Support",
    text: "Schoolwork, study skills, IEP guidance and university admissions.",
    meta: "Grades 3 to 12",
    anchor: "#academic",
  },
  {
    icon: Heart,
    title: "Emotional Coaching",
    text: "Confidence, resilience and the courage to speak up.",
    meta: "60 minutes",
    anchor: "#coaching",
  },
]

type Program = {
  id: string
  label: string
  title: string
  intro: string
  who: string[]
  includes: string[]
  format: string[]
  link?: { href: string; text: string }
  note?: string
}

const programs: Program[] = [
  {
    id: "dyslexia",
    label: "Our core specialty",
    title: "Literacy and Dyslexia Intervention",
    intro:
      "One on one teaching for children who find reading, spelling or writing hard, with or without a dyslexia diagnosis. We use Orton Gillingham and Structured Word Inquiry to teach how words work, clearly and in order, so reading stops being guesswork.",
    who: [
      "Children who guess at words or avoid reading",
      "Children who practise spelling but can't remember it",
      "Children with diagnosed or suspected dyslexia",
      "Children from age 5, and older students too",
    ],
    includes: [
      "Phonemic awareness, phonics and decoding",
      "Reading fluency and comprehension",
      "Spelling and written expression",
      "Progress checked every session, with updates for you",
    ],
    format: ["45 minutes", "Online or in person", "$70 CAD a session"],
    link: { href: "/dyslexia-tutoring-mississauga", text: "Read more about dyslexia tutoring" },
  },
  {
    id: "dyscalculia",
    label: "Structured math",
    title: "Structured Math Support",
    intro:
      "For children with dyscalculia or other math learning differences. Homework help on its own often doesn't reach the real gap, so we teach the foundations of number clearly and in order, with hands on materials, so ideas make sense before they are memorized.",
    who: [
      "Children whose math facts won't stick",
      "Children who find numbers and place value confusing",
      "Children who freeze at word problems",
      "Children with diagnosed or suspected dyscalculia",
    ],
    includes: [
      "Number sense and place value",
      "Math fact fluency",
      "Word problems and mathematical reasoning",
      "Multisensory teaching, one step at a time",
    ],
    format: ["45 minutes", "Online or in person"],
  },
  {
    id: "academic",
    label: "Academic support",
    title: "Academic Support, IEP and University Admissions",
    intro:
      "Help for students with learning differences, from middle school to graduation. We support schoolwork and the skills behind it, and Samira Raza-Qureshi, our Head of Educational Consulting, guides families through IEPs and university applications.",
    who: [
      "Students in grades 3 to 12",
      "Students who struggle to stay organized or keep up",
      "Families who want help understanding an IEP",
      "High school students planning for university",
    ],
    includes: [
      "Math, writing, reading comprehension, science and test prep",
      "Study skills, organization and time management",
      "IEP guidance: understanding the plan and asking for the right support",
      "University admissions: program choice, essays and scholarships",
    ],
    format: ["45 minutes", "Online or in person", "$70 CAD a session"],
  },
  {
    id: "coaching",
    label: "Emotional coaching",
    title: "Emotional Coaching",
    intro:
      "Children who find learning hard often start to doubt themselves. Our coaching helps children and teens build confidence, handle setbacks and speak up for what they need, at school and beyond.",
    who: [
      "Children and teens who doubt themselves",
      "Students who compare themselves to others",
      "Students who find it hard to speak up in class",
      "Young people who want help setting goals",
    ],
    includes: [
      "Building confidence and resilience",
      "Handling peer pressure",
      "Goal setting and planning",
      "Speaking up with teachers and in class",
    ],
    format: ["60 minutes", "Online or in person", "$125 CAD a session"],
    note: "This is coaching, not therapy.",
  },
]

const stages = [
  { title: "Understand", text: "We learn about your child, your concerns and any assessments you already have." },
  { title: "Assess", text: "We find out which skills are secure and which need teaching." },
  { title: "Plan", text: "We build a personal plan and match your child with one specialist." },
  { title: "Teach", text: "Clear, structured, one on one sessions, usually twice a week." },
  { title: "Review", text: "We check progress every session, keep you updated and adjust as we go." },
]

function ProgramSection({ p, tinted }: { p: Program; tinted: boolean }) {
  return (
    <section id={p.id} className={`scroll-mt-24 py-20 lg:py-24 ${tinted ? "bg-[#00A7B7]/[0.06]" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <Eyebrow>{p.label}</Eyebrow>
          <Heading className="mt-3 text-5xl md:text-6xl">{p.title}</Heading>
          <p className="mt-5 text-lg leading-relaxed text-[#4a5a5e]">{p.intro}</p>
          {p.note && <p className="mt-3 text-base font-semibold text-[#007f8b]">{p.note}</p>}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className={`rounded-3xl p-8 ${tinted ? "bg-white" : "bg-[#00A7B7]/[0.06]"}`}>
            <Heading as="h3" className="text-3xl">Who it helps</Heading>
            <ul className="mt-5 flex flex-col gap-3">
              {p.who.map((w) => (
                <li key={w} className="flex items-start gap-3 text-base leading-relaxed">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#00A7B7]" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className={`rounded-3xl p-8 ${tinted ? "bg-white" : "bg-[#00A7B7]/[0.06]"}`}>
            <Heading as="h3" className="text-3xl">What we work on</Heading>
            <ul className="mt-5 flex flex-col gap-3">
              {p.includes.map((w) => (
                <li key={w} className="flex items-start gap-3 text-base leading-relaxed">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#00A7B7]" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-2">
            {p.format.map((f) => (
              <li key={f} className="rounded-full bg-[#00A7B7] px-4 py-2 text-sm font-bold text-white">
                {f}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {p.link && (
              <Link
                href={p.link.href}
                className="inline-flex items-center gap-2 text-base font-bold text-[#007f8b] hover:underline"
              >
                {p.link.text}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <BookButton />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function ProgramsPage() {
  return (
    <>
      <main
        className={`${bebas.variable} ${montserrat.variable} min-h-screen bg-white font-[family-name:var(--font-rr-body)] text-[#14262b]`}
      >
        <PageHero
          eyebrow="Our programs"
          title="Support for every stage of learning."
          accent="More than tutoring."
          text="Specialist literacy intervention is at the heart of what we do, with math, academic support and coaching around it. Every program is one on one, online or in person in Mississauga."
        />

        <section className="bg-white pb-20">
          <div className="mx-auto grid max-w-6xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4">
            {overview.map((o) => (
              <a
                key={o.title}
                href={o.anchor}
                className="group flex flex-col rounded-3xl bg-white p-7 shadow-lg shadow-[#14262b]/[0.06] ring-1 ring-[#14262b]/[0.06] transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00A7B7]/10 text-[#00A7B7]">
                  <o.icon className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b]">{o.meta}</p>
                <Heading as="h3" className="mt-2 text-3xl">{o.title}</Heading>
                <p className="mt-2 flex-1 text-base leading-relaxed text-[#4a5a5e]">{o.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-base font-bold text-[#007f8b]">
                  See details
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {programs.map((p, i) => (
          <ProgramSection key={p.id} p={p} tinted={i % 2 === 0} />
        ))}

        {/* How we work */}
        <section className="bg-[#00A7B7] py-20 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Our approach</p>
              <h2 className="mt-3 font-[family-name:var(--font-rr-heading)] text-5xl uppercase leading-[0.95] tracking-wide md:text-6xl">
                How we work with every child
              </h2>
            </div>
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {stages.map((s, i) => (
                <li key={s.title} className="rounded-3xl bg-white/10 p-6">
                  <span className="font-[family-name:var(--font-rr-heading)] text-4xl text-white/70">0{i + 1}</span>
                  <p className="mt-2 text-xl font-bold">{s.title}</p>
                  <p className="mt-2 text-base leading-relaxed text-white/90">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ConsultSteps />

        <section className="bg-white pb-4">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-6 text-center">
            <p className="text-base leading-relaxed text-[#4a5a5e]">
              Not sure which program fits? Tell us about your child and we&rsquo;ll help you decide.
            </p>
            <MessageButton />
          </div>
        </section>

        <HomeClosing />
      </main>
      <StickyCTA />
    </>
  )
}
