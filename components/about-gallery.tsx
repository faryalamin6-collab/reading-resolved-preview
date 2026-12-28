import Image from "next/image"
import { Eyebrow, Heading } from "./home-ui"

const photos = [
  { src: "/images/gallery-1.jpg", w: 825, h: 1100, text: "Matching magnetic letters, then writing each capital and small letter by hand." },
  { src: "/images/about-story-real.jpg", w: 1400, h: 1050, text: "Tracing sandpaper letters, then shaping each one with pipe cleaners and play dough." },
  { src: "/images/gallery-2.jpg", w: 750, h: 1000, text: "Building the ways to make 5 with coloured blocks, then drawing them." },
  { src: "/images/gallery-5.jpg", w: 1000, h: 750, text: "Word families on the whiteboard: do, doing, done, does and play, plays, player, played." },
  { src: "/images/gallery-4.jpg", w: 1000, h: 750, text: "Matching short words to pictures, like mom, pop and dog." },
  { src: "/images/gallery-7.jpg", w: 688, h: 1000, text: "Joining two words to make compound words, like rain and bow." },
  { src: "/images/gallery-6.jpg", w: 1000, h: 750, text: "Shaping the letter k in play dough, copied from a letter card." },
]

export function AboutGallery() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Inside our sessions</Eyebrow>
          <Heading tone="teal" className="mt-3 text-5xl md:text-6xl">
            Learning you can see
          </Heading>
          <p className="mt-4 text-lg leading-relaxed text-[#4a5a5e]">
            A few moments from real Reading Resolved sessions.
          </p>
        </div>
        <div className="mt-12 columns-2 gap-4 lg:columns-3 lg:gap-6">
          {photos.map((p, i) => (
            <figure
              key={p.src}
              data-from="up"
              className="rr-reveal mb-4 break-inside-avoid lg:mb-6"
              style={{ "--d": `${(i % 3) * 120}ms` } as React.CSSProperties}
            >
              <Image
                src={p.src}
                alt={p.text}
                width={p.w}
                height={p.h}
                sizes="(min-width: 1024px) 360px, 50vw"
                className="w-full rounded-2xl"
              />
              <figcaption className="mt-2 text-base leading-snug text-[#4a5a5e]">{p.text}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
