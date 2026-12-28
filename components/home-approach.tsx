import Link from "next/link"
import { ArrowRight, ChartLine, PencilLine, Search, Target } from "lucide-react"
import { Heading } from "./home-ui"

const steps = [
  { icon: Search, title: "Understand", text: "We learn how your child thinks." },
  { icon: Target, title: "Personalize", text: "Clear goals that fit your child." },
  { icon: PencilLine, title: "Teach", text: "Structured lessons, one step at a time." },
  { icon: ChartLine, title: "Monitor", text: "We track progress and adjust." },
]

export function HomeApproach() {
  return (
    <section className="bg-[#00A7B7] py-16 text-white lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            Our approach
          </p>
          <Heading tone="white" className="mt-3 text-5xl md:text-6xl">
            Your journey with us
          </Heading>
        </div>
        <ol className="relative mx-auto mt-10 flex max-w-sm flex-col gap-7 lg:mt-12 lg:max-w-none lg:flex-row lg:gap-4">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[23px] top-6 border-l-2 border-dotted border-white/60 lg:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden border-t-2 border-dotted border-white/60 lg:block"
          />
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative flex items-center gap-4 text-left lg:flex-1 lg:flex-col lg:gap-0 lg:text-center"
            >
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#00A7B7]">
                <s.icon className="h-5 w-5" />
              </span>
              <div className="lg:mt-4">
                <p className="text-xs font-medium tracking-[0.2em] text-white/70">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <Heading as="h3" tone="white" className="text-3xl lg:mt-1">
                  {s.title}
                </Heading>
                <p className="mt-1 text-base leading-snug text-white/90 lg:mx-auto lg:max-w-[14rem]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-base font-bold text-white hover:underline"
          >
            Discover our approach
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
