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
  tone = "dark",
}: {
  children: React.ReactNode
  className?: string
  as?: "h1" | "h2" | "h3"
  tone?: "dark" | "teal" | "white"
}) {
  const color = { dark: "#14262b", teal: "#00A7B7", white: "#ffffff" }[tone]
  return (
    <Tag
      className={`font-[family-name:var(--font-rr-heading)] font-normal uppercase tracking-wide ${className}`}
      style={{ lineHeight: 0.9, color }}
    >
      {children}
    </Tag>
  )
}

export function BookButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="/book"
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#00A7B7] px-6 py-4 text-base font-bold sm:px-7 text-white shadow-lg shadow-[#00A7B7]/25 transition hover:bg-[#008f9d] ${className}`}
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
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border-2 border-[#00A7B7] px-6 py-[14px] sm:px-7 text-base font-bold text-[#007f8b] transition hover:bg-[#00A7B7]/5 ${className}`}
    >
      Send Us a Message
    </Link>
  )
}
