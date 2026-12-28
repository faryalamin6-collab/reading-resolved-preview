import Image from "next/image"
import { Eyebrow, Heading } from "./home-ui"

const team = [
  {
    name: "Shireen Saamir",
    initials: "SS",
    image: "/images/team-shireen-photo.jpg",
    title: "Director of Structured Learning",
    credentials: ["Orton Gillingham Certified", "ABNLP Master Practitioner", "20+ years experience"],
    bio: "Shireen brings more than 20 years of specialized education experience. Certified in Orton Gillingham, Structured Math and Structured Word Inquiry, she creates a personal path for each learner.",
  },
  {
    name: "Samira Raza Qureshi",
    initials: "SR",
    image: "/images/team-samira-photo.jpg",
    title: "Head of Educational Consulting",
    credentials: ["Curriculum leader", "IEP advocate", "20+ years in education"],
    bio: "After more than two decades as a curriculum leader in the Peel District School Board, Samira knows how schools work. She leads academic coaching, IEP support, curriculum planning and university admissions guidance.",
  },
  {
    name: "Tracey Bowes",
    initials: "TB",
    image: "/images/team-tracey-photo.jpg",
    title: "Lead Structured Literacy Specialist",
    credentials: ["M.Ed in Literacy", "Orton Gillingham Certified", "31 years experience"],
    bio: "Tracey has 31 years of classroom experience and training in Orton Gillingham, LETRS, EBLI and Structured Word Inquiry, which she brings to every dyslexia intervention session.",
  },
  {
    name: "Vangjelika",
    initials: "V",
    image: "/images/team-vangjelika-photo.jpg",
    title: "Academic Coach",
    credentials: ["Ontario Certified Teacher", "Executive functioning", "10+ years experience"],
    bio: "Vangjelika helps students build executive functioning, set goals and take on challenging work with confidence, in a setting where trying something hard feels safe.",
  },
]

export function AboutTeam() {
  return (
    <section id="team" className="scroll-mt-24 bg-[#00A7B7]/[0.06] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Our team</Eyebrow>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Meet our specialists</Heading>
          <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
            Together, our team brings more than 100 years of experience in
            education.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {team.map((m) => (
            <li key={m.name} className="flex flex-col gap-5 rounded-3xl bg-white p-8 shadow-sm">
              <div className="flex items-center gap-5">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-[#00A7B7]/10 shadow-md">
                  <Image src={m.image} alt={m.name} fill sizes="96px" className="object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#14262b]">{m.name}</h3>
                  <p className="mt-1 text-base font-semibold text-[#007f8b]">{m.title}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2">
                {m.credentials.map((c) => (
                  <li key={c} className="rounded-full bg-[#00A7B7]/10 px-3 py-1 text-sm font-semibold text-[#007f8b]">
                    {c}
                  </li>
                ))}
              </ul>
              <p className="text-base leading-relaxed text-[#4a5a5e]">{m.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
