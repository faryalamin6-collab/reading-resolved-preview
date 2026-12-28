import { Facebook, Instagram, Linkedin } from "lucide-react"

// Reading Resolved social profiles. Fill in each address once it is
// confirmed. A profile with no address is not shown anywhere on the site.
export const socialProfiles = [
  { name: "Instagram", icon: Instagram, href: "" },
  { name: "Facebook", icon: Facebook, href: "" },
  { name: "LinkedIn", icon: Linkedin, href: "" },
].filter((s) => s.href)
