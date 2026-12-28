import Image from "next/image"
import { CalendarCheck, ClipboardList, MessagesSquare } from "lucide-react"
import { BookButton, Eyebrow, Heading, MessageButton } from "./home-ui"

// Shared pieces for the inner pages: a simple page hero, the trust strip and
// the "what happens next" consultation steps.

export function PageHero({
  eyebrow,
  title,
  accent,
  text,
  children,
  image,
  imageAlt = "",
  imagePosition = "center",
}: {
  eyebrow: string
  title: string
  accent?: string
  text: string
  children?: React.ReactNode
  image?: string
  imageAlt?: string
  imagePosition?: string
}) {
  return (
    <section className="flex flex-col bg-white">
      {/* On phones the photo sits right under the heading; on computers it
          comes after the words and buttons */}
      <div className="order-1 mx-auto w-full max-w-5xl px-6 pt-10 text-center lg:pt-16">
        <p className="rr-reveal mx-auto w-fit rounded-full bg-[#00A7B7]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b]">
          {eyebrow}
        </p>
        <Heading as="h1" className="rr-reveal rr-d1 mt-6 text-[2.5rem] sm:text-6xl md:text-7xl">
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-[#00A7B7]">{accent}</span>
            </>
          )}
        </Heading>
      </div>
      {image && (
        <div className="order-2 mt-8 lg:order-4 lg:mt-0">
          <PhotoBand src={image} alt={imageAlt} position={imagePosition} />
        </div>
      )}
      <div className={`order-3 mx-auto w-full max-w-5xl px-6 text-center ${image ? "pb-14 lg:pb-16" : "pb-14 lg:pb-20"}`}>
        <p className={`rr-reveal rr-d2 mx-auto max-w-2xl text-base leading-relaxed text-[#4a5a5e] sm:text-lg ${image ? "mt-0 lg:mt-6" : "mt-6"}`}>
          {text}
        </p>
        {children ?? (
          <div className="rr-reveal rr-d3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BookButton />
            <MessageButton />
          </div>
        )}
      </div>
    </section>
  )
}

// A wide rounded photo under a page's opening words.
export function PhotoBand({
  src,
  alt,
  position = "center",
}: {
  src: string
  alt: string
  position?: string
}) {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-14 lg:pb-20">
      <div
        data-from="up"
        className="rr-reveal rr-img rr-d3 overflow-hidden rounded-[2rem] shadow-xl shadow-[#14262b]/10"
      >
        <Image
          src={src}
          alt={alt}
          width={1170}
          height={780}
          sizes="(min-width: 1200px) 1100px, 100vw"
          className="aspect-[4/3] w-full object-cover sm:aspect-[2/1]"
          style={{ objectPosition: position }}
        />
      </div>
    </div>
  )
}

const trust = [
  { value: "25+", label: "Years of experience" },
  { value: "773", label: "Families supported" },
  { value: "5.0", label: "Google rating" },
  { value: "1 on 1", label: "Every session" },
]

export function TrustStrip() {
  return (
    <section className="bg-white pb-6">
      <div className="mx-auto max-w-5xl px-6">
        <ul className="grid grid-cols-2 gap-4 rounded-[2rem] bg-[#00A7B7]/[0.06] p-6 sm:p-8 md:grid-cols-4">
          {trust.map((t) => (
            <li key={t.label} className="text-center">
              <p className="font-[family-name:var(--font-rr-heading)] text-5xl text-[#00A7B7]">
                {t.value === "1 on 1" ? (
                  // The heading font only has capitals, so "on" is set in the
                  // body font to keep it lower case
                  <>
                    1{" "}
                    <span className="font-[family-name:var(--font-rr-body)] text-3xl font-bold lowercase">on</span>{" "}
                    1
                  </>
                ) : (
                  t.value
                )}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#4a5a5e]">{t.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const steps = [
  {
    icon: CalendarCheck,
    title: "Book a free call",
    text: "Pick a time and tell us about your child and what you have tried.",
  },
  {
    icon: MessagesSquare,
    title: "Talk it through",
    text: "We explain which support may suit them and answer your questions.",
  },
  {
    icon: ClipboardList,
    title: "Get a clear plan",
    text: "If you go ahead, we see where your child is now and match them with the right specialist.",
  },
]

export function ConsultSteps({ tinted = false }: { tinted?: boolean }) {
  return (
    <section className={`py-16 lg:py-20 ${tinted ? "bg-[#00A7B7]/[0.06]" : "bg-white"}`}>
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Getting started</Eyebrow>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">What happens next</Heading>
          <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
            Every family starts with a free consultation. No pressure, and no
            diagnosis needed.
          </p>
        </div>
        <ol className="mx-auto mt-10 flex max-w-md flex-col md:max-w-none md:flex-row">
          {steps.map((s, i) => {
            const last = i === steps.length - 1
            return (
              <li key={s.title} className="relative flex gap-4 pb-7 last:pb-0 md:flex-1 md:flex-col md:gap-0 md:pb-0 md:pr-8">
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[15px] top-9 border-l-2 border-dotted border-[#00A7B7]/50 md:bottom-auto md:left-10 md:right-2 md:top-[15px] md:border-l-0 md:border-t-2"
                  />
                )}
                <span className="relative z-[1] flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#00A7B7] font-[family-name:var(--font-rr-heading)] text-lg leading-none text-white">
                  {i + 1}
                </span>
                <div className="md:mt-4">
                  <Heading as="h3" className="text-2xl">
                    {s.title}
                  </Heading>
                  <p className="mt-1 text-base leading-relaxed text-[#4a5a5e]">{s.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
        <div className="mt-10 text-center">
          <BookButton />
        </div>
      </div>
    </section>
  )
}

