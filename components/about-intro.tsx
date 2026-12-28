import Image from "next/image"
import { BookButton, Heading } from "./home-ui"

export function AboutIntro() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 pb-14 pt-6 lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-6 lg:py-20">
        {/* On phones Sakina's photo sits right under the heading; on computers
            it stays in its own column beside all the text */}
        <div className="flex flex-col gap-5 sm:gap-6 lg:self-end">
          <p className="w-fit rounded-full bg-[#00A7B7]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b]">
            About Reading Resolved
          </p>
          <Heading as="h1" className="text-[2.25rem] sm:text-6xl md:text-7xl lg:text-7xl">
            Beyond learning barriers.{" "}
            <span className="text-[#00A7B7]">Beyond limiting beliefs.</span>
          </Heading>
        </div>

        <figure className="relative mx-auto mt-2 w-full max-w-md lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center">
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

        <div className="flex flex-col gap-5 sm:gap-6 lg:col-start-1 lg:row-start-2 lg:self-start">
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
      </div>
    </section>
  )
}
