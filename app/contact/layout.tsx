import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | Reading Resolved",
  description:
    "Send a message, call or text, or book a free 30 minute consultation with a reading specialist. Based in Mississauga, in person at select locations and online worldwide.",
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
