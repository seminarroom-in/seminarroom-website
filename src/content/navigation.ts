export const primaryNav = [
  { label: "About", href: "/about" },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "Industry Inspiration Program", href: "/programs/industry-inspiration" },
      { label: "Corporate Readiness Program", href: "/programs/corporate-readiness" },
      { label: "AI Training for Placements", href: "/programs/ai-training-for-placements" },
    ],
  },
  { label: "For Institutions", href: "/for-institutions" },
  { label: "Career opportunities", href: "/careers" },
  { label: "Success Stories", href: "/success-stories" },
] as const;

export const footerNav = {
  programs: [
    { label: "Our Programs", href: "/programs" },
    { label: "Industry Inspiration", href: "/programs/industry-inspiration" },
    { label: "Corporate Readiness", href: "/programs/corporate-readiness" },
    { label: "AI Training for Placements", href: "/programs/ai-training-for-placements" },
  ],
  audiences: [
    { label: "For Institutions", href: "/for-institutions" },
    { label: "For Students", href: "/for-students" },
    { label: "For Industry Experts", href: "/for-experts" },
    { label: "Career opportunities", href: "/careers" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Partners", href: "/partners" },
    { label: "Success Stories", href: "/success-stories" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms and Conditions", href: "/terms" },
  ],
} as const;
