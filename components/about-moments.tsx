import Image from "next/image"

// Two bright photos between Sakina's letter and the values section, so the
// page has a visual break. These are stock photos, not our own sessions.
const photos = [
  {
    src: "/images/about-moment-letters.jpg",
    alt: "A young girl on a rug arranging wooden letter tiles",
  },
  {
    src: "/images/about-moment-reading.jpg",
    alt: "A young girl reading a book on a blue sofa, holding her soft toy",
  },
]

export function AboutMoments() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-4 px-6 sm:gap-6">
        {photos.map((p) => (
          <li key={p.src} className="overflow-hidden rounded-[1.5rem] shadow-lg shadow-[#14262b]/10">
            <Image
              src={p.src}
              alt={p.alt}
              width={900}
              height={900}
              sizes="(min-width: 900px) 420px, 50vw"
              className="aspect-square w-full object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
