import { MessageCircle } from "lucide-react"
import { BookButton, Heading } from "./home-ui"

// Opens a WhatsApp chat with the practice number
const WHATSAPP_URL = "https://wa.me/16476325801"

export function HomeTalk() {
  return (
    <section className="bg-white pb-20 lg:pb-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-[2.5rem] bg-[#00A7B7]/[0.08] px-8 py-14 text-center md:px-16">
          <Heading tone="teal" className="text-4xl md:text-5xl">Not sure what your child needs?</Heading>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#4a5a5e]">
            You don&rsquo;t need a diagnosis or all the answers. If you&rsquo;d
            like to talk first, message us on WhatsApp. If you&rsquo;re ready,
            book your free consultation.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BookButton />
            <a
              href={WHATSAPP_URL || "/contact"}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#00A7B7] bg-white px-7 py-[14px] text-base font-bold text-[#007f8b] transition hover:bg-[#00A7B7]/5"
              {...(WHATSAPP_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
