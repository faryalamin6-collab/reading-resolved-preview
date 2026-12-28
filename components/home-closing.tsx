import { Mail, Phone } from "lucide-react"
import { BookButton, Heading, MessageButton } from "./home-ui"

export function HomeClosing() {
  return (
    <section className="bg-white pb-24 pt-8">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-[2.5rem] bg-[#00A7B7]/[0.08] px-5 py-14 text-center sm:px-8 sm:py-16 md:px-16">
          <Heading tone="teal" className="text-5xl md:text-7xl">
            Your child&rsquo;s future doesn&rsquo;t have to look like today
          </Heading>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#4a5a5e]">
            Let&rsquo;s start building the confidence, skills and independence they deserve.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BookButton />
            <MessageButton className="bg-white" />
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 text-base font-medium text-[#4a5a5e] sm:flex-row sm:gap-8">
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
    </section>
  )
}
