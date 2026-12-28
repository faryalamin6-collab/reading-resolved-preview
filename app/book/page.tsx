import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Phone } from "lucide-react"
import { bebas, montserrat } from "@/components/home-fonts"
import { Eyebrow, Heading } from "@/components/home-ui"
import { BookCalendly } from "@/components/book-calendly"

export const metadata: Metadata = {
  title: "Book Your Free Consultation | Reading Resolved",
  description:
    "Book a free 30 minute call with a reading specialist, online or in person in Mississauga, to talk about your child's needs and the right next step.",
}

export default function BookPage() {
  return (
    <main
      className={`${bebas.variable} ${montserrat.variable} bg-white font-[family-name:var(--font-rr-body)] text-[#14262b]`}
    >
      {/* A short photo banner: edge to edge on phones, a rounded band on computers */}
      <div className="mx-auto w-full max-w-5xl sm:px-6 sm:pt-8">
        <Image
          src="/images/book-hero.jpg"
          alt="A mother and her son reading a book together on the living room floor"
          width={1600}
          height={1067}
          priority
          sizes="(min-width: 1024px) 976px, 100vw"
          className="aspect-[2/1] w-full object-cover sm:aspect-[3/1] sm:rounded-[2rem]"
          style={{ objectPosition: "center 28%" }}
        />
      </div>
      <section className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 pb-6 pt-8 text-center lg:pt-10">
        <Eyebrow>Free consultation</Eyebrow>
        <Heading as="h1" className="text-5xl md:text-6xl lg:text-7xl">
          Book your free consultation
        </Heading>
        <p className="max-w-2xl text-lg leading-relaxed text-[#4a5a5e]">
          A free 30 minute call with a reading specialist. We&apos;ll talk
          about your child&apos;s needs and the right next step for them.
        </p>
        <p className="text-base text-[#4a5a5e]">
          Based in Mississauga &middot; In person at select locations and online worldwide.
        </p>
        <p className="text-base font-semibold text-[#007f8b]">
          No obligation. Your confirmation email arrives straight away.
        </p>
      </section>

      <section className="mx-auto w-full max-w-5xl sm:px-6">
        <BookCalendly />
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20 pt-4 text-center">
        <p className="text-base leading-relaxed text-[#4a5a5e]">
          Would you rather talk first? Call or text{" "}
          <a
            href="tel:6476325801"
            className="inline-flex items-center gap-1 font-semibold text-[#007f8b] underline underline-offset-4"
          >
            <Phone className="h-4 w-4" />
            (647) 632 5801
          </a>
          ,{" "}
          <a
            href="https://wa.me/16476325801"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#007f8b] underline underline-offset-4"
          >
            message us on WhatsApp
          </a>{" "}
          or{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#007f8b] underline underline-offset-4"
          >
            send us a message
          </Link>
          .
        </p>
      </section>
    </main>
  )
}
