import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const team: { name: string; title: string; initials: string; image?: string }[] = [
  { name: "Shireen Saamir", title: "Director of Structured Learning", initials: "SS", image: "/images/team-shireen-photo.jpg" },
  { name: "Samira Raza Qureshi", title: "Head of Educational Consulting", initials: "SR", image: "/images/team-samira-photo.jpg" },
  { name: "Tracey Bowes", title: "Lead Structured Literacy Specialist", initials: "TB", image: "/images/team-tracey-photo.jpg" },
  { name: "Vangjelika", title: "Academic Coach", initials: "V", image: "/images/team-vangjelika-photo.jpg" },
]

export function HomeTeam() {
  return (
    <section className="bg-[#00A7B7]/[0.06] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Who will teach your child</Eyebrow>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Meet our specialists</Heading>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {team.map((m) => (
            <li key={m.name} tabIndex={0} className="group flex flex-col items-center text-center outline-none">
              <div className="relative h-32 w-32 overflow-hidden rounded-full bg-white shadow-md transition-transform duration-300 ease-out group-hover:scale-110 group-focus:scale-110 group-active:scale-110 motion-reduce:transition-none">
                {m.image ? (
                  <Image src={m.image} alt={m.name} fill sizes="128px" className="object-cover" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center font-[family-name:var(--font-rr-heading)] text-4xl text-[#00A7B7]">
                    {m.initials}
                  </span>
                )}
              </div>
              <p className="mt-4 text-base font-bold text-[#14262b]">{m.name}</p>
              <p className="mt-1 text-sm leading-snug text-[#4a5a5e]">{m.title}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-base font-bold text-[#007f8b] hover:underline"
          >
            Meet the whole team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
