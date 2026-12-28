import { Facebook, Instagram, Linkedin } from "lucide-react"

// Reading Resolved social profiles. A profile with no address is not shown
// anywhere on the site.
export const socialProfiles = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/reading_resolved/" },
  { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/profile.php?id=61594454349454" },
  { name: "LinkedIn", icon: Linkedin, href: "https://ca.linkedin.com/company/readingresolved" },
].filter((s) => s.href)
