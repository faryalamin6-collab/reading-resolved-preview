import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { socialProfiles } from "@/lib/social"

export function Footer() {
  return (
    <footer className="bg-[#f6f5f1]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-3 md:col-span-2">
            <Link href="/" className="inline-block transition-opacity hover:opacity-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.png"
                alt="Reading Resolved"
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-2 max-w-sm text-base leading-relaxed text-muted-foreground">
              Expert literacy intervention for children and teens with dyslexia and learning differences. Serving families for over 25 years.
            </p>
            <div className="mt-2 flex items-center gap-2 text-base text-muted-foreground sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Mississauga, Ontario
            </div>
            <a href="tel:6476325801" className="flex items-center gap-2 text-base text-muted-foreground sm:text-sm transition-colors hover:text-foreground">
              <Phone className="h-3.5 w-3.5 text-primary" />
              (647) 632 5801
            </a>
            <a href="mailto:readingresolved@gmail.com" className="flex items-center gap-2 text-base text-muted-foreground transition-colors hover:text-foreground sm:text-sm">
              <Mail className="h-3.5 w-3.5 text-primary" />
              readingresolved@gmail.com
            </a>
            {socialProfiles.length > 0 && (
              <div className="mt-1 flex items-center gap-2">
                {socialProfiles.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Reading Resolved on ${s.name} (opens in a new tab)`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                  >
                    <s.icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2.5 mt-1">
              <Link
                href="/about"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                About Us
              </Link>
              <Link
                href="/programs"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                Programs
              </Link>
              <Link
                href="/success-stories"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                Success Stories
              </Link>
              <Link
                href="/faq"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                Contact
              </Link>
              <Link
                href="/student-registration"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                Student Registration
              </Link>
            </div>
          </div>

          {/* Programs */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Programs
            </h4>
            <div className="flex flex-col gap-2.5 mt-1">
              <Link
                href="/programs#dyslexia"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                Literacy and Dyslexia Intervention
              </Link>
              <Link
                href="/programs#dyscalculia"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                Structured Math
              </Link>
              <Link
                href="/programs#academic"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                Academic Support
              </Link>
              <Link
                href="/programs#coaching"
                className="text-base text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                Life &amp; Emotional Coaching
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-muted-foreground">
            {"© "}{new Date().getFullYear()}{" Reading Resolved. All rights reserved."}
          </p>
          <p className="text-sm text-muted-foreground">
            Based in Mississauga &middot; In person at select locations and online worldwide.
          </p>
        </div>
      </div>
    </footer>
  )
}
