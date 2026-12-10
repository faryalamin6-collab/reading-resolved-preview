import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const services = [
  {
    title: "Literacy and Dyslexia Intervention",
    text: "One on one reading, spelling and writing support using Orton Gillingham and Structured Word Inquiry.",
    image: "/images/program-dyslexia.jpg",
    href: "/programs#dyslexia",
  },
  {
    title: "Structured Math",
    text: "Multisensory math support for dyscalculia, so numbers finally make sense.",
    image: "/images/program-academic.jpg",
    href: "/programs#dyscalculia",
  },
  {
    title: "Academic Support",
    text: "Help across subjects, study skills and test prep, from middle school to graduation.",
    image: "/images/student-success.jpg",
    href: "/programs#academic",
  },
  {
    title: "IEP Support",
    text: "Samira helps you understand your child's IEP and speak up for the support they need.",
    image: "/images/program-academic-teen.jpg",
    href: "/programs#academic",
  },
  {
    title: "University Admissions",
    text: "Samira guides high school students through program choice, essays and scholarships.",
    image: "/images/programs-hero-graduate.jpg",
    href: "/programs#academic",
  },
  {
    title: "Emotional Coaching",
    text: "Coaching for kids that builds confidence, resilience and the courage to speak up.",
    image: "/images/life-coaching.jpg",
    href: "/programs#coaching",
  },
]

export function HomeServices() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>How we help</Eyebrow>
          <Heading className="mt-3 text-5xl md:text-6xl">More than tutoring</Heading>
          <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
            Support for every stage, from first words to university applications.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg shadow-[#14262b]/[0.06] ring-1 ring-[#14262b]/[0.06] transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <Heading as="h3" className="text-3xl">{s.title}</Heading>
                <p className="text-base leading-relaxed text-[#4a5a5e]">{s.text}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-base font-bold text-[#007f8b]">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
