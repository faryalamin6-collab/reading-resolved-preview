import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-card py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        {/* Decorative */}
        <div className="mx-auto mb-8 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-primary/40" />
          <div className="h-2 w-2 rotate-45 bg-primary" />
          <div className="h-px w-16 bg-primary/40" />
        </div>

        <h2 className="font-serif text-3xl text-foreground md:text-4xl lg:text-5xl">
          <span className="text-balance">
            {"Your child\u2019s future doesn\u2019t have to look like today."}
          </span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {"Let\u2019s start building the confidence, skills and independence they deserve."}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild className="text-base shadow-lg shadow-primary/20">
            <a href="/book">
              Book My Free Consultation
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild className="text-base border-primary text-primary hover:bg-primary/5">
            <Link href="/contact">Send Us a Message</Link>
          </Button>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <a
            href="tel:6476325801"
            className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
              <Phone className="h-3.5 w-3.5 text-primary" />
            </span>
            Call/Text: (647) 632-5801
          </a>
          <a
            href="mailto:readingresolved@gmail.com"
            className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
              <Mail className="h-3.5 w-3.5 text-primary" />
            </span>
            readingresolved@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
