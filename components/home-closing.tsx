import Image from "next/image"
import { Mail, Phone } from "lucide-react"
import { BookButton, Heading, MessageButton } from "./home-ui"

// The closing invitation on every main page. On phones it stays a centred
// panel; on computers it is a compact two column panel with a photo on the
// left, so it never outshouts the page's own main heading.
export function HomeClosing() {
  return (
    <section className="bg-white pb-20 pt-8 lg:pb-20 lg:pt-10">
      <div className="mx-auto max-w-5xl px-6">
        <div className="overflow-hidden rounded-[2.5rem] bg-[#00A7B7]/[0.08] lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          <div className="relative hidden lg:block">
            <Image
              src="/images/closing-family.jpg"
              alt="A smiling mother hugging her daughter close on the sofa"
              fill
              sizes="(min-width: 1024px) 420px, 0px"
              className="object-cover"
              style={{ objectPosition: "55% 30%" }}
            />
          </div>
          <div className="px-5 py-14 text-center sm:px-8 sm:py-16 md:px-16 lg:px-12 lg:py-12 lg:text-left">
            <Heading tone="teal" className="text-[2rem] sm:text-4xl md:text-5xl lg:text-[2.75rem]">
              Your child&rsquo;s future doesn&rsquo;t have to look like today
            </Heading>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[#4a5a5e] lg:mx-0">
              Let&rsquo;s start building the confidence, skills and independence they deserve.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
              <BookButton />
              <MessageButton className="bg-white" />
            </div>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 text-base font-medium text-[#4a5a5e] sm:flex-row sm:gap-8 lg:flex-col lg:items-start lg:gap-2">
              <a href="tel:6476325801" className="flex items-center gap-2 hover:text-[#14262b]">
                <Phone className="h-4 w-4 text-[#00A7B7]" />
                Call or text (647) 632 5801
              </a>
              <a href="mailto:readingresolved@gmail.com" className="flex items-center gap-2 break-all hover:text-[#14262b]">
                <Mail className="h-4 w-4 text-[#00A7B7]" />
                readingresolved@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
