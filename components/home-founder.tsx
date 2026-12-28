import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const credentials = [
  "Orton Gillingham Certified",
  "Structured Word Inquiry Coach",
  "NLP Life Coach",
]

export function HomeFounder() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <figure className="mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-[#14262b]/10">
            <Image
              src="/images/sakina-studio.jpg"
              alt="Sakina Khan, founder of Reading Resolved"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-4 text-center text-base font-medium text-[#4a5a5e]">
            Sakina Khan, founder, Reading Resolved
          </figcaption>
        </figure>
        <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
          <Eyebrow>Meet our founder</Eyebrow>
          <div>
            <Heading tone="teal" className="text-5xl md:text-6xl">Sakina Khan</Heading>
            <p className="mt-1 text-base font-semibold text-[#007f8b]">
              Founder and literacy specialist
            </p>
          </div>
          <p className="text-lg leading-relaxed text-[#4a5a5e]">
            In more than 25 years in education, Sakina has seen that what holds a
            child back is not always ability, effort or potential. Sometimes no
            one has yet understood what stands in their way.
          </p>
          <p className="text-lg leading-relaxed text-[#4a5a5e]">
            Her path runs through Montessori education, educational leadership
            and specialist literacy intervention. The Orton Gillingham Approach
            is at the heart of her work, enriched by Structured Word Inquiry.
          </p>
          <blockquote className="text-lg font-medium italic leading-relaxed text-[#14262b] lg:border-l-4 lg:border-[#00A7B7] lg:pl-5">
            &ldquo;Learning to read can change a child&rsquo;s academic journey.
            But learning to believe in themselves can change so much more.&rdquo;
          </blockquote>
          <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
            {credentials.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-2 rounded-full bg-[#00A7B7]/10 px-4 py-2 text-sm font-semibold text-[#007f8b]"
              >
                <Award className="h-4 w-4" />
                {c}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="inline-flex w-fit items-center gap-2 text-base font-bold text-[#007f8b] hover:underline"
          >
            Read Sakina&rsquo;s story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
