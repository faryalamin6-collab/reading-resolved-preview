import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Clock, MapPin, Star, UserRound, Wallet } from "lucide-react"
import { bebas, montserrat } from "@/components/home-fonts"
import { Eyebrow, Heading } from "@/components/home-ui"
import { ConsultSteps, PageHero, TrustStrip } from "@/components/rr-shared"
import { HomeClosing } from "@/components/home-closing"
import { StickyCTA } from "@/components/sticky-cta"

export const metadata: Metadata = {
  title: "Dyslexia Tutoring in Mississauga | Reading Resolved",
  description:
    "Specialist dyslexia tutoring and literacy intervention in Mississauga. One on one Orton Gillingham and Structured Word Inquiry sessions for children from age 5, online or in person across the GTA.",
  alternates: {
    canonical: "/dyslexia-tutoring-mississauga",
  },
  openGraph: {
    title: "Dyslexia Tutoring in Mississauga | Reading Resolved",
    description:
      "One on one literacy intervention using Orton Gillingham and Structured Word Inquiry. Online and in person sessions across the GTA.",
    type: "website",
  },
}

const signs = [
  "Guesses at unfamiliar words, reads slowly or avoids reading aloud",
  "Practises spelling words, then forgets them soon after",
  "Understands stories read aloud but struggles to read on their own",
  "Has had tutoring and is still struggling",
  "A teacher has suggested a reading specialist",
]

const comparison = [
  { tutoring: "Current schoolwork", intervention: "The gaps underneath the schoolwork" },
  { tutoring: "Finishing assignments", intervention: "Skills your child can use on their own" },
  { tutoring: "Practising the curriculum", intervention: "Clear, structured teaching of how words work" },
  { tutoring: "The task in front of them", intervention: "Reading and spelling foundations that last" },
]

const approaches = [
  {
    title: "Orton Gillingham",
    image: "/images/about-story-real.jpg",
    alt: "Sandpaper letters with the same letters shaped in pipe cleaners and play dough",
    text: "A structured way of teaching reading and spelling, step by step. Children see, hear, say and write each sound and pattern, and every lesson builds on what they already know.",
  },
  {
    title: "Structured Word Inquiry",
    image: "/images/gallery-5.jpg",
    alt: "Word families written on a whiteboard during a session",
    text: "Children learn why words are spelled the way they are, through meaning, word parts and word history. Spelling starts to make sense instead of feeling like memory work.",
  },
]

const session = [
  "Review what your child has already learned, so it sticks",
  "Teach the next sound, pattern or word part clearly, one step at a time",
  "Practise it by seeing, saying and writing it",
  "Read and spell real words and sentences using the new skill",
  "Note what your child has mastered and what comes next",
]

const details = [
  { icon: Clock, title: "45 minute sessions", text: "Usually two a week, one on one." },
  { icon: UserRound, title: "Same specialist", text: "Your child works with one specialist who knows them well." },
  { icon: MapPin, title: "Online or in person", text: "Based in Mississauga · In person at select locations and online worldwide." },
  { icon: Wallet, title: "$70 CAD a session", text: "No registration, material or assessment fees." },
]

const people = [
  ["Sakina Khan", "Founder", "/images/sakina-studio.jpg"],
  ["Tracey Bowes", "Lead Structured Literacy Specialist", "/images/team-tracey-photo.jpg"],
  ["Shireen Saamir", "Director of Structured Learning", "/images/team-shireen-photo.jpg"],
  ["Samira Raza Qureshi", "Head of Educational Consulting", "/images/team-samira-photo.jpg"],
]

export default function DyslexiaTutoringMississaugaPage() {
  return (
    <>
      <main
        className={`${bebas.variable} ${montserrat.variable} bg-white font-[family-name:var(--font-rr-body)] text-[#14262b]`}
      >
        <PageHero
          image="/images/dyslexia-hero.jpg"
          imageAlt="A mother and daughter reading a picture book together"
          imagePosition="center top"
          eyebrow="Dyslexia tutoring in Mississauga"
          title="Specialist dyslexia intervention."
          accent="Reading support for children who learn differently."
          text="One on one dyslexia tutoring and literacy intervention for reading, spelling and writing, using Orton Gillingham and Structured Word Inquiry. For children from age 5, online or in person."
        />
        <TrustStrip />

        {/* Signs parents notice */}
        <section className="overflow-hidden bg-white pb-20 pt-10 lg:pb-24 lg:pt-14">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Is this your child?</Eyebrow>
              <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Signs parents often notice</Heading>
              <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
                Your child doesn&rsquo;t need a dyslexia diagnosis to start. If
                reading or spelling feels harder for them than it should, we can
                help you work out why.
              </p>
              <figure data-from="up" className="rr-reveal mt-8">
                <Image
                  src="/images/signs-book.jpg"
                  alt="A picture word book with short words matched to pictures"
                  width={1200}
                  height={516}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="w-full rounded-3xl shadow-xl shadow-[#14262b]/10"
                />
                <figcaption className="mt-2 text-base text-[#4a5a5e]">
                  From one of our sessions: matching short words to pictures.
                </figcaption>
              </figure>
            </div>
            <ul className="flex flex-col gap-2">
              {signs.map((s, i) => (
                <li
                  key={s}
                  className="rr-reveal flex items-center gap-3 rounded-xl bg-[#00A7B7]/[0.06] px-3 py-2.5"
                  style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00A7B7] text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-base font-medium leading-snug">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tutoring vs intervention */}
        <section className="bg-[#00A7B7]/[0.06] py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>More than tutoring</Eyebrow>
              <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Tutoring or literacy intervention?</Heading>
              <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
                Tutoring has its place. When a child keeps struggling with
                reading, though, they usually need the foundations taught
                directly.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-white p-8">
                <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#4a5a5e]">
                  Tutoring usually focuses on
                </p>
                <ul className="mt-5 flex flex-col gap-4">
                  {comparison.map((c) => (
                    <li key={c.tutoring} className="text-base leading-relaxed text-[#4a5a5e]">
                      {c.tutoring}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-[#00A7B7] p-8 text-white">
                <p className="text-sm font-bold uppercase tracking-[0.15em] text-white/80">
                  Literacy intervention focuses on
                </p>
                <ul className="mt-5 flex flex-col gap-4">
                  {comparison.map((c) => (
                    <li key={c.intervention} className="flex items-start gap-3 text-base font-semibold leading-relaxed">
                      <Check className="mt-1 h-4 w-4 shrink-0" />
                      {c.intervention}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How we help */}
        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>How we help</Eyebrow>
              <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Two proven approaches</Heading>
              <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
                Our specialists are trained in both and choose what each child
                needs. We work on phonics, decoding, fluency, spelling and
                writing.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {approaches.map((a) => (
                <div
                  key={a.title}
                  data-from="up"
                  className="rr-reveal overflow-hidden rounded-3xl bg-white shadow-lg shadow-[#14262b]/[0.06] ring-1 ring-[#14262b]/[0.06]"
                >
                  <Image
                    src={a.image}
                    alt={a.alt}
                    width={1000}
                    height={750}
                    sizes="(min-width: 768px) 540px, 100vw"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-7">
                    <Heading as="h3" className="text-4xl">
                      {a.title}
                    </Heading>
                    <p className="mt-3 text-base leading-relaxed text-[#4a5a5e]">{a.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <Heading as="h3" className="text-4xl">What a session looks like</Heading>
                <p className="mt-3 text-base leading-relaxed text-[#4a5a5e]">
                  Every session is planned around your child. A typical lesson
                  moves through these steps.
                </p>
                <ol className="mt-6 flex flex-col gap-2">
                  {session.map((s, i) => (
                    <li
                      key={s}
                      className="rr-reveal flex items-center gap-4 rounded-xl bg-[#00A7B7]/[0.06] px-4 py-3"
                      style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
                    >
                      <span className="font-[family-name:var(--font-rr-heading)] text-3xl leading-none text-[#00A7B7]">
                        {i + 1}
                      </span>
                      <span className="text-base leading-snug">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <figure data-from="up" className="rr-reveal mx-auto w-full max-w-md">
                <Image
                  src="/images/gallery-1.jpg"
                  alt="Magnetic letters beside a child's handwriting practice"
                  width={825}
                  height={1100}
                  sizes="(min-width: 1024px) 448px, 100vw"
                  className="w-full rounded-3xl shadow-xl shadow-[#14262b]/10"
                />
                <figcaption className="mt-2 text-center text-base text-[#4a5a5e]">
                  Seeing, saying and writing each letter.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* How you see progress */}
        <section className="bg-[#00A7B7]/[0.06] py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]">
            <figure data-from="up" className="rr-reveal order-last mx-auto w-full max-w-sm lg:order-first">
              <Image
                src="/images/gallery-7.jpg"
                alt="A notebook page joining two words to make compound words"
                width={688}
                height={1000}
                sizes="(min-width: 1024px) 384px, 100vw"
                className="w-full rounded-3xl shadow-xl shadow-[#14262b]/10"
              />
            </figure>
            <div>
              <Eyebrow>Clear updates</Eyebrow>
              <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">How you see progress</Heading>
              <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
                We check what your child has mastered in every session and
                adjust the plan as we go.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
                You get regular updates in the way that suits you: written
                reports, session notes or a call.
              </p>
              <div className="mt-6 rounded-2xl bg-white p-6">
                <p className="text-base font-semibold text-[#14262b]">Have a psychoeducational assessment?</p>
                <p className="mt-2 text-base leading-relaxed text-[#4a5a5e]">
                  We read it before sessions begin and explain the
                  recommendations in plain language. We can also talk with
                  your child&rsquo;s school.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Format and fees */}
        <section className="bg-[#00A7B7] py-20 text-white lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                Sessions and fees
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-rr-heading)] text-5xl uppercase leading-[0.95] tracking-wide md:text-6xl">
                Simple and clear
              </h2>
            </div>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {details.map((d) => (
                <li key={d.title} className="rounded-3xl bg-white/10 p-7">
                  <d.icon className="h-7 w-7" />
                  <p className="mt-4 text-xl font-bold">{d.title}</p>
                  <p className="mt-2 text-base leading-relaxed text-white/90">{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Family story */}
        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <Eyebrow>A family&rsquo;s experience</Eyebrow>
            <div className="mt-6 flex justify-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <blockquote className="mt-6 text-2xl font-medium leading-snug md:text-3xl">
              &ldquo;I am truly impressed with the way Sakina works, how she
              relates to my daughter and the progress she has made as a
              result.&rdquo;
            </blockquote>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#4a5a5e]">
              At 8, her daughter could only read very simple books. After a year
              of sessions, two hours a week, she was almost finished her first
              chapter book, by choice.
            </p>
            <p className="mt-4 font-semibold text-[#007f8b]">Judith Versloot, PhD, parent</p>
            <Link
              href="/success-stories"
              className="mt-8 inline-flex items-center gap-2 text-base font-bold text-[#007f8b] hover:underline"
            >
              Read more family stories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Who you will work with */}
        <section className="bg-[#00A7B7]/[0.06] py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <Eyebrow>Who you&rsquo;ll work with</Eyebrow>
              <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Trained, experienced specialists</Heading>
              <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
                Founder Sakina Khan is Orton Gillingham certified and a
                Structured Word Inquiry coach, with more than 25 years in
                education. Tracey Bowes, our Lead Structured Literacy
                Specialist, holds an M.Ed in Literacy and has 31 years of
                teaching experience.
              </p>
              <Link
                href="/about#team"
                className="mt-6 inline-flex items-center gap-2 text-base font-bold text-[#007f8b] hover:underline"
              >
                Meet the whole team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {people.map(([name, role, photo], i) => (
                <li
                  key={name}
                  className="rr-reveal flex items-center gap-4 rounded-3xl bg-white p-5"
                  style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
                >
                  <Image
                    src={photo}
                    alt={name}
                    width={160}
                    height={160}
                    className="h-20 w-20 shrink-0 rounded-full object-cover object-top"
                  />
                  <div>
                    <p className="text-lg font-bold">{name}</p>
                    <p className="mt-1 text-sm font-semibold text-[#007f8b]">{role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ConsultSteps />

        <section className="bg-white pb-4">
          <p className="mx-auto max-w-3xl px-6 text-center text-base leading-relaxed text-[#4a5a5e]">
            Based in Mississauga &middot; In person at select locations and online worldwide.
          </p>
        </section>

        <HomeClosing />
      </main>
      <StickyCTA />
    </>
  )
}
