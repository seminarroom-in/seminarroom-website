export const site = {
  name: "Seminarroom",
  legalName: "Seminarroom Education Private Limited",
  tagline: "Igniting student aspirations for limitless futures.",
  description:
    "Seminarroom connects higher education institutions with industry professionals for curriculum-aligned learning, corporate readiness, and AI training for placements.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://seminarroom.in",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "",
  contact: {
    email: "[Email placeholder]",
    phone: "[Phone placeholder]",
    address: "[Office address placeholder]",
  },
  social: {
    linkedin: "", // placeholder until public URL supplied
    instagram: "https://www.instagram.com/seminar.room/",
    facebook: "https://www.facebook.com/profile.php?id=100076628678176",
  },
} as const;
