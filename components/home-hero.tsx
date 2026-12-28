import Image from "next/image"
import { BookButton, Heading, MessageButton } from "./home-ui"
import { CountUp } from "./home-count"

const stats = [
  { to: 25, decimals: 0, suffix: "+", label: "Years of experience" },
  { to: 773, decimals: 0, suffix: "", label: "Families supported" },
  { to: 5, decimals: 1, suffix: "", label: "Google rating" },
]

export function HomeHero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 pb-14 pt-6 lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-6 lg:py-20">
        {/* On phones the picture sits right under the heading; on computers it
            stays in its own column beside all the text */}
        <div className="flex flex-col gap-5 sm:gap-6 lg:self-end">
          <p className="rr-reveal w-fit rounded-full bg-[#00A7B7]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b]">
            Expert literacy intervention
          </p>
          <Heading as="h1" className="rr-reveal rr-d1 text-[2.25rem] sm:text-6xl md:text-7xl lg:text-7xl">
            When learning is a struggle,{" "}
            <span className="text-[#00A7B7]">the right support makes a difference.</span>
          </Heading>
        </div>

        <div className="rr-reveal rr-img rr-d2 relative mb-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-0 lg:self-center">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-2xl shadow-[#14262b]/10">
            <Image
              src="/images/home-hero-pexels.jpg"
              alt="A smiling boy with his school bag in a bright classroom"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 right-4 grid grid-cols-3 gap-x-4 rounded-2xl bg-white px-3 py-5 shadow-xl shadow-[#14262b]/10 sm:left-6 sm:right-6 sm:gap-x-6 sm:px-5">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-[family-name:var(--font-rr-heading)] text-4xl text-[#00A7B7]">
                  <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
                </div>
                <p className="text-sm font-medium leading-tight text-[#4a5a5e]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 sm:gap-6 lg:col-start-1 lg:row-start-2 lg:self-start">
          <p className="rr-reveal rr-d2 max-w-xl text-base leading-relaxed text-[#4a5a5e] sm:text-lg">
            Individualized support in reading, spelling, writing and math, from
            experienced learning specialists.
          </p>
          <div className="rr-reveal rr-d3 flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <MessageButton />
          </div>
          <p className="rr-reveal rr-d4 text-base text-[#4a5a5e]">
            Based in Mississauga &middot; In person at select locations and online worldwide.
          </p>
        </div>
      </div>
    </section>
  )
}
