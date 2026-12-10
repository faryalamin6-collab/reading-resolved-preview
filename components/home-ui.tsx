import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00A7B7]">
      {children}
    </p>
  )
}

export function Heading({
  children,
  className = "",
  as: Tag = "h2",
}: {
  children: React.ReactNode
  className?: string
  as?: "h1" | "h2" | "h3"
}) {
  return (
    <Tag
      className={`font-[family-name:var(--font-rr-heading)] font-normal uppercase leading-[0.95] tracking-wide text-[#14262b] ${className}`}
    >
      {children}
    </Tag>
  )
}

export function BookButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="/book"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#00A7B7] px-7 py-4 text-base font-bold text-white shadow-lg shadow-[#00A7B7]/25 transition hover:bg-[#008f9d] ${className}`}
    >
      Book My Free Consultation
      <ArrowRight className="h-4 w-4" />
    </a>
  )
}

export function MessageButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/contact"
      className={`inline-flex items-center justify-center rounded-full border-2 border-[#00A7B7] px-7 py-[14px] text-base font-bold text-[#007f8b] transition hover:bg-[#00A7B7]/5 ${className}`}
    >
      Send Us a Message
    </Link>
  )
}
