import { Eyebrow, Heading } from "./home-ui"

const fees = [
  {
    name: "Literacy and Dyslexia Intervention",
    detail: "Reading, spelling and fluency, online or in person",
    duration: "45 minutes",
    price: "$70",
  },
  {
    name: "Academic Support",
    detail: "Core subjects, study skills and university admissions",
    duration: "45 minutes",
    price: "$70",
  },
  {
    name: "Life & Emotional Coaching",
    detail: "Confidence, goal setting and speaking up, online or in person",
    duration: "60 minutes",
    price: "$125",
  },
]

export function HomePricing() {
  return (
    <section className="bg-white pb-20 pt-2 lg:pb-24 lg:pt-4">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Fees</Eyebrow>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">Session fees</Heading>
          <p className="mt-4 text-base text-[#4a5a5e]">
            All fees are per session, in Canadian dollars.
          </p>
        </div>
        <ul className="mt-12 flex flex-col gap-4">
          {fees.map((f) => (
            <li
              key={f.name}
              className="flex flex-col items-center gap-3 rounded-3xl bg-[#00A7B7]/[0.06] p-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left"
            >
              <div>
                <p className="text-lg font-bold text-[#14262b]">{f.name}</p>
                <p className="mt-1 text-base text-[#4a5a5e]">{f.detail}</p>
              </div>
              <div className="flex items-baseline justify-center gap-2 sm:flex-col sm:items-end sm:gap-0">
                <span className="font-[family-name:var(--font-rr-heading)] text-4xl text-[#00A7B7]">
                  {f.price} CAD
                </span>
                <span className="text-base text-[#4a5a5e]">{f.duration}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-relaxed text-[#4a5a5e]">
          IEP Support and University Admissions are part of Academic Support,
          at the same rate.
        </p>
      </div>
    </section>
  )
}
