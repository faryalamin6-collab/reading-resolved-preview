import Image from "next/image"
import { BookButton, Heading } from "./home-ui"

export function AboutIntro() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-14 pt-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex flex-col gap-5 sm:gap-6">
          <p className="w-fit rounded-full bg-[#00A7B7]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b]">
            About Reading Resolved
          </p>
          <Heading as="h1" className="text-[2.25rem] sm:text-6xl md:text-7xl lg:text-7xl">
            Beyond learning barriers.{" "}
            <span className="text-[#00A7B7]">Beyond limiting beliefs.</span>
          </Heading>
          <p className="max-w-xl text-base leading-relaxed text-[#4a5a5e] sm:text-lg">
            For more than 25 years, Reading Resolved has helped children who find
            learning hard rebuild their skills, their confidence and their belief
            in themselves.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <a
              href="#team"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#00A7B7] px-7 py-[14px] text-base font-bold text-[#007f8b] transition hover:bg-[#00A7B7]/5"
            >
              Meet our team
            </a>
          </div>
        </div>

        {/* Photo spot: Sakina's own photo. Swap for the new photo Faryal sends. */}
        <figure className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-[#14262b]/10">
            <Image
              src="/images/sakina-studio.jpg"
              alt="Sakina Khan, founder of Reading Resolved"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-4 text-center text-base font-medium text-[#4a5a5e]">
            Sakina Khan, founder, Reading Resolved
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
