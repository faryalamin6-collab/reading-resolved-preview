import type { Metadata } from "next"
import Image from "next/image"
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
    "One on one literacy and dyslexia intervention, structured math, academic support with IEP and university admissions guidance, and Life & Emotional Coaching. Online or in person in Mississauga.",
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
    title: "Life & Emotional Coaching",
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
  image?: { src: string; alt: string; position?: string }
  tiles?: { src: string; alt: string; label: string; position?: string }[]
  extra?: { id?: string; title: string; intro: string; points: { label?: string; text: string }[] }[]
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
    link: { href: "/dyslexia-tutoring-mississauga", text: "Read more about specialist dyslexia intervention" },
    image: {
      src: "/images/programs-literacy.jpg",
      alt: "Two children sorting alphabet cards at a bright yellow table",
      position: "center 40%",
    },
  },
  {
    id: "dyscalculia",
    label: "Math learning differences",
    title: "Structured Math",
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
    image: {
      src: "/images/programs-math.jpg",
      alt: "A child's hands choosing coloured bead bars from a wooden math tray",
      position: "center 60%",
    },
  },
  {
    id: "academic",
    label: "School and beyond",
    title: "Academic Support, IEP and University Admissions",
    intro:
      "Help for students with learning differences, from middle school to graduation, and guidance for their parents. We support schoolwork and the skills behind it, and Samira Raza Qureshi, our Head of Educational Consulting, guides families through IEPs, school decisions and university applications.",
    who: [
      "Students in grades 3 to 12",
      "Students who struggle to stay organized or keep up",
      "Families who want help understanding an IEP",
      "Parents who want to advocate for their child at school",
      "Grade 10 to 12 students planning for university or college",
    ],
    includes: [
      "Math, writing, reading comprehension, science and test prep",
      "Study skills, organization and time management",
      "School decisions: course selection, school transitions, alternative programs and graduation requirements",
      "Parent coaching: helping your child at home",
    ],
    format: ["45 minutes", "Online or in person", "$70 CAD a session"],
    tiles: [
      { src: "/images/programs-tile-academic.jpg", alt: "A smiling teenage girl working through her notes with a teacher", label: "Academic Support", position: "30% center" },
      { src: "/images/programs-tile-iep.jpg", alt: "Parents sitting with their daughter as she works on her schoolwork", label: "IEP Support" },
      { src: "/images/programs-tile-admissions.jpg", alt: "Three older students looking through a book together in a library", label: "University Admissions" },
    ],
    extra: [
      {
        title: "IEP support",
        intro:
          "An IEP is an Individual Education Plan, the plan a school writes for a student who needs extra support. We help families make sense of it and speak up for their child.",
        points: [
          { text: "Understanding your child\u2019s plan" },
          { text: "Reviewing school documents" },
          { text: "Spotting gaps in support" },
          { text: "Preparing for school meetings" },
        ],
      },
      {
        id: "admissions",
        title: "University and college admissions",
        intro:
          "For grades 10 to 12. Admissions coaching helps students discover who they are and find the right path, so they can apply with confidence. Students can join at any stage.",
        points: [
          {
            label: "Grade 10",
            text: "Discover strengths and the careers that fit them, choose courses that keep options open, and build the academic skills they need.",
          },
          {
            label: "Grade 11",
            text: "Explore college and university options, plan courses, extracurriculars and admission requirements, start a portfolio, and build the writing and interview skills behind strong supplementary applications.",
          },
          {
            label: "Grade 12",
            text: "Narrow down the programs that fit, get guided through every application, and complete supplementary applications with support.",
          },
        ],
      },
    ],
  },
  {
    id: "coaching",
    label: "Confidence and wellbeing",
    title: "Life & Emotional Coaching",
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
    image: {
      src: "/images/programs-coaching.jpg",
      alt: "A smiling girl raising her hand for a high five with her teacher",
      position: "25% 30%",
    },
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
  const box = `rounded-3xl p-8 ${tinted ? "bg-white" : "bg-[#00A7B7]/[0.06]"}`
  return (
    <section id={p.id} className={`scroll-mt-24 py-20 lg:py-24 ${tinted ? "bg-[#00A7B7]/[0.06]" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl px-6">
        {/* A picture opens each program, so there is a break between them */}
        {p.image && (
          <div className="rr-img mb-10 overflow-hidden rounded-[2rem] shadow-xl shadow-[#14262b]/10">
            <Image
              src={p.image.src}
              alt={p.image.alt}
              width={1600}
              height={900}
              sizes="(min-width: 1200px) 1100px, 100vw"
              className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
              style={{ objectPosition: p.image.position ?? "center" }}
            />
          </div>
        )}
        {p.tiles && (
          <ul className="mb-10 grid grid-cols-3 gap-3 sm:gap-6">
            {p.tiles.map((t) => (
              <li key={t.label}>
                <div className="overflow-hidden rounded-2xl shadow-lg shadow-[#14262b]/10 sm:rounded-[1.5rem]">
                  <Image
                    src={t.src}
                    alt={t.alt}
                    width={1000}
                    height={669}
                    sizes="(min-width: 1200px) 360px, 33vw"
                    className="aspect-square w-full object-cover sm:aspect-[4/3]"
                    style={{ objectPosition: t.position ?? "center" }}
                  />
                </div>
                <p className="mt-3 text-center text-sm font-bold leading-tight text-[#007f8b] sm:text-base">{t.label}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14262b]">{p.label}</p>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">{p.title}</Heading>
          <p className="mt-5 text-lg leading-relaxed text-[#4a5a5e]">{p.intro}</p>
          {p.note && <p className="mt-3 text-base font-semibold text-[#007f8b]">{p.note}</p>}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className={box}>
            <Heading as="h3" tone="teal" className="text-3xl">Who it helps</Heading>
            <ul className="mt-5 flex flex-col gap-3">
              {p.who.map((w) => (
                <li key={w} className="flex items-start gap-3 text-base leading-relaxed">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#00A7B7]" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className={box}>
            <Heading as="h3" tone="teal" className="text-3xl">What we work on</Heading>
            <ul className="mt-5 flex flex-col gap-3">
              {p.includes.map((w) => (
                <li key={w} className="flex items-start gap-3 text-base leading-relaxed">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#00A7B7]" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          {p.extra?.map((e) => (
            <div key={e.title} id={e.id} className={`${box} ${e.id ? "scroll-mt-24" : ""}`}>
              <Heading as="h3" tone="teal" className="text-3xl">{e.title}</Heading>
              <p className="mt-4 text-base leading-relaxed text-[#4a5a5e]">{e.intro}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {e.points.map((pt) => (
                  <li key={pt.text} className="flex items-start gap-3 text-base leading-relaxed">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#00A7B7]" />
                    <span>
                      {pt.label && <strong className="font-bold text-[#14262b]">{pt.label}: </strong>}
                      {pt.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-6">
          <ul className="flex flex-wrap items-center gap-2">
            {p.format.map((f) => (
              <li key={f} className="whitespace-nowrap rounded-full bg-[#00A7B7] px-4 py-2 text-sm font-bold text-white">
                {f}
              </li>
            ))}
            <li>
              {/* Outlined, the same size as the pills beside it */}
              <a
                href="/book"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#00A7B7] px-4 py-[6px] text-sm font-bold text-[#007f8b] transition hover:bg-[#00A7B7]/10"
              >
                Book My Free Consultation
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
            </li>
          </ul>
          {p.link && (
            <Link
              href={p.link.href}
              className="inline-flex items-center gap-2 text-base font-bold text-[#007f8b] hover:underline sm:whitespace-nowrap"
            >
              {p.link.text}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          )}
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
          image="/images/programs-hero.jpg"
          imageAlt="Children cheering with their teacher in a bright classroom"
          imagePosition="center top"
          eyebrow="Our programs"
          title="Specialist support for dyslexia and learning differences."
          accent="More than tutoring."
          text="Literacy and dyslexia intervention is at the heart of what we do, with structured math beside it. We also offer academic support, IEP and university admissions guidance, and coaching. Every program is one on one."
        />

        <section className="bg-white pb-20">
          <p className="mx-auto max-w-6xl px-6 pb-8 text-center text-base font-semibold text-[#4a5a5e]">
            Based in Mississauga · In person at select locations and online worldwide.
          </p>
          <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
            {overview.slice(0, 2).map((o) => (
              <a
                key={o.title}
                href={o.anchor}
                className="group flex flex-col rounded-3xl bg-[#00A7B7] p-8 text-white shadow-lg shadow-[#14262b]/[0.06] transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white">
                  <o.icon className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-white/80">{o.meta}</p>
                <Heading as="h3" tone="white" className="mt-2 text-4xl">{o.title}</Heading>
                <p className="mt-2 flex-1 text-lg leading-relaxed text-white/90">{o.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-base font-bold text-white">
                  See details
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
          <Heading as="h3" className="mx-auto mt-14 max-w-6xl px-6 text-center text-3xl">We also offer</Heading>
          <div className="mx-auto mt-6 grid max-w-4xl gap-4 px-6 sm:grid-cols-2">
            {overview.slice(2).map((o) => (
              <a
                key={o.title}
                href={o.anchor}
                className="group flex flex-col rounded-3xl bg-[#00A7B7]/[0.06] p-6 transition hover:bg-[#00A7B7]/[0.1]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#00A7B7]">
                  <o.icon className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b]">{o.meta}</p>
                <Heading as="h3" className="mt-2 text-2xl">{o.title}</Heading>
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
