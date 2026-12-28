import Image from "next/image"
import { Eyebrow, Heading } from "./home-ui"

export function AboutStory() {
  return (
    <section id="story" className="bg-[#00A7B7]/[0.06] py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <Eyebrow>A letter from Sakina</Eyebrow>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">
            It began in a Montessori classroom
          </Heading>
        </div>
        <figure data-from="up" className="rr-reveal mt-10">
          <Image
            src="/images/about-montessori.jpg"
            alt="A boy sitting on a red mat in a Montessori classroom, sorting wooden tablets"
            width={1600}
            height={1067}
            sizes="(min-width: 800px) 720px, 100vw"
            className="w-full rounded-[2rem] shadow-xl shadow-[#14262b]/10"
          />
          <figcaption className="mt-3 text-center text-base text-[#4a5a5e]">
            Hands on materials in a Montessori classroom.
          </figcaption>
        </figure>
        <div className="mt-10 flex flex-col gap-6 text-center text-lg leading-relaxed text-[#4a5a5e]">
          <p>
            I noticed children who would happily explore every material in the
            room but carefully avoid the one area where words lived. It wasn&rsquo;t
            defiance, and it wasn&rsquo;t a lack of interest. It was something deeper.
          </p>
          <blockquote className="rounded-2xl bg-white px-6 py-5 font-[family-name:var(--font-rr-heading)] text-3xl uppercase leading-tight tracking-wide text-[#14262b] md:text-4xl">
            Fear. Shame. The quiet belief that &ldquo;I can&rsquo;t do this.&rdquo;
          </blockquote>
          <p>
            Even with beautiful hands on materials, some children still couldn&rsquo;t
            break through. The hurt turned into frustration, the frustration into
            avoidance, and a bright, curious child began to believe something that
            simply isn&rsquo;t true: &ldquo;I&rsquo;m not smart.&rdquo;
          </p>
          <p className="text-xl font-semibold text-[#14262b]">
            I refused to let that be the end of their story.
          </p>
          <p>
            I went looking for answers. When the right approaches meet a real
            understanding of how children learn, reading begins to make sense.
            Children who avoided books start picking them up.
          </p>
          <p>
            That is why I founded Reading Resolved: to support the whole child. The
            skill, the emotion and the confidence. As our students grew, so did our
            support, from dyslexia intervention to academic coaching and emotional
            coaching. Children need more than tutoring. They need someone who stays.
          </p>
          <p className="flex flex-col items-center gap-1">
            <span className="text-lg font-bold text-[#14262b]">Sakina Khan</span>
            <span className="text-base font-light text-[#7a888b]">Founder, Reading Resolved</span>
          </p>
        </div>
      </div>
    </section>
  )
}
