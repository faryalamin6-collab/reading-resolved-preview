import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const reviews = [
  {
    quote: "She had written her own party agenda and for the first time, I could understand what she had written.",
    author: "Susan W.",
  },
  {
    quote: "Today, she’s reading novels on her own and takes pride in her progress…",
    author: "Catriona S.",
  },
  {
    quote: "…our daughter is almost finished reading (voluntarily) her first chapter book with over 100 pages!",
    author: "Judith V.",
  },
]

export function HomeReviews() {
  return (
    <section className="bg-[#00A7B7]/[0.06] pb-20 pt-2 lg:pb-24 lg:pt-4">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Family stories</Eyebrow>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">In their own words</Heading>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.author}
              className="flex flex-col justify-between gap-6 rounded-3xl bg-white p-7 shadow-sm"
            >
              <div className="flex flex-col gap-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="text-lg font-medium leading-snug text-[#14262b]">
                  {"“"}{r.quote}{"”"}
                </blockquote>
              </div>
              <figcaption className="text-base font-semibold text-[#007f8b]">{r.author}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/success-stories"
            className="inline-flex items-center gap-2 text-base font-bold text-[#007f8b] hover:underline"
          >
            Read all family stories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
