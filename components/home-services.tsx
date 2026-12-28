import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const featured = [
  {
    title: "Literacy and Dyslexia Intervention",
    text: "One on one reading, spelling and writing support using Orton Gillingham and Structured Word Inquiry, for children from age 5.",
    image: "/images/home-literacy-pexels.jpg",
    href: "/programs#dyslexia",
    cta: "Explore literacy intervention",
  },
  {
    title: "Structured Math",
    text: "Multisensory math support for children with dyscalculia and other math learning differences, helping numbers finally make sense.",
    image: "/images/home-math-pexels.jpg",
    href: "/programs#dyscalculia",
    cta: "Explore structured math",
  },
]

const more = [
  {
    image: "/images/home-tile-academic.jpg",
    title: "Academic Support",
    text: "Schoolwork, study skills and test prep.",
    href: "/programs#academic",
  },
  {
    image: "/images/home-tile-iep.jpg",
    title: "IEP Support",
    text: "Understanding your child's IEP and asking for the right support.",
    href: "/programs#academic",
  },
  {
    image: "/images/home-tile-admissions.jpg",
    title: "University Admissions",
    text: "Supplementary applications, program choice, essays and scholarships.",
    href: "/programs#admissions",
  },
  {
    image: "/images/home-tile-coaching.jpg",
    title: "Life & Emotional Coaching",
    text: "Confidence, resilience and speaking up.",
    href: "/programs#coaching",
  },
]

export function HomeServices() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>How we help</Eyebrow>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Our specialist programs</Heading>
          <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
            Structured learning support for children with dyslexia and
            learning differences.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {featured.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="rr-lift group overflow-hidden rounded-3xl bg-white shadow-lg shadow-[#14262b]/[0.06] ring-1 ring-[#14262b]/[0.06]"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-3 p-8">
                <Heading as="h3" className="text-4xl">{s.title}</Heading>
                <p className="text-lg leading-relaxed text-[#4a5a5e]">{s.text}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-base font-bold text-[#007f8b]">
                  {s.cta}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-20">
          <Heading as="h3" className="text-center text-4xl">We also offer</Heading>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {more.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="rr-lift group flex flex-col overflow-hidden rounded-3xl bg-[#00A7B7]/[0.06]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-4 sm:p-6">
                  <p className="text-base font-bold text-[#14262b] sm:text-lg">{s.title}</p>
                  <p className="text-base leading-relaxed text-[#4a5a5e]">{s.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-1 text-base font-bold text-[#007f8b]">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
