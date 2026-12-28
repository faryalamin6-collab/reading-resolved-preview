import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Student Registration | Reading Resolved",
  description:
    "Register your child with Reading Resolved so we can understand their needs and plan their sessions.",
}

export default function StudentRegistrationLayout({ children }: { children: React.ReactNode }) {
  return children
}
