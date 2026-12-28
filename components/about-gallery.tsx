import Image from "next/image"
import { Eyebrow, Heading } from "./home-ui"

// Six photos in three even columns: each column holds one tall and one wide
// photo, so the columns end at about the same height.
const photos = [
  { src: "/images/gallery-1.jpg", w: 825, h: 1100, text: "Matching magnetic letters, then writing each capital and small letter by hand." },
  { src: "/images/about-story-real.jpg", w: 1400, h: 1050, text: "Tracing sandpaper letters, then shaping each one with pipe cleaners and play dough." },
  { src: "/images/gallery-5.jpg", w: 1000, h: 750, text: "Word families on the whiteboard: do, doing, done, does and play, plays, player, played." },
  { src: "/images/gallery-2.jpg", w: 750, h: 1000, text: "Building the ways to make 5 with coloured blocks, then drawing them." },
  { src: "/images/gallery-7.jpg", w: 688, h: 1000, text: "Joining two words to make compound words, like rain and bow." },
  { src: "/images/gallery-6.jpg", w: 1000, h: 750, text: "Shaping the letter k in play dough, copied from a letter card." },
]

type Photo = (typeof photos)[number]

function GalleryPhoto({ p, i }: { p: Photo; i: number }) {
  return (
    <figure
      data-from="up"
      className="rr-reveal"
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
  )
}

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
        {/* Phones and tablets: two columns, three photos each */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:hidden">
          {[0, 1].map((c) => (
            <div key={c} className="flex flex-col gap-4">
              {photos.filter((_, i) => i % 2 === c).map((p, i) => (
                <GalleryPhoto key={p.src} p={p} i={i} />
              ))}
            </div>
          ))}
        </div>
        {/* Computers: three columns, one tall and one wide photo in each */}
        <div className="mt-12 hidden grid-cols-3 gap-6 lg:grid">
          {[0, 1, 2].map((c) => (
            <div key={c} className="flex flex-col gap-6">
              {photos.slice(c * 2, c * 2 + 2).map((p, i) => (
                <GalleryPhoto key={p.src} p={p} i={c + i} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
