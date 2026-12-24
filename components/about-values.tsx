import { Eyebrow, Heading } from "./home-ui"

const values = [
  {
    title: "Understand first",
    text: "We can't help a child move forward until we understand where they are, what they experience and what they need.",
  },
  {
    title: "Skill and confidence together",
    text: "Orton Gillingham and Structured Word Inquiry build the skills. Patient, encouraging teaching rebuilds the belief.",
  },
  {
    title: "The whole child",
    text: "Not every barrier is academic. We pay attention to confidence, habits and feelings as well as reading and writing.",
  },
]

export function AboutValues() {
  return (
    <section className="bg-[#00A7B7] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            What guides us
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-rr-heading)] text-5xl uppercase leading-[0.95] tracking-wide md:text-6xl">
            Every child has brilliance within them
          </h2>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <li key={v.title} className="rounded-3xl bg-white/10 p-8">
              <span className="font-[family-name:var(--font-rr-heading)] text-4xl text-white/70">
                0{i + 1}
              </span>
              <h3 className="mt-2 text-xl font-bold">{v.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-white/90">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
