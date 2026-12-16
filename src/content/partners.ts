export type PartnerLogo = {
  name: string;
  src: string;
  alt: string;
};

export const institutionPartners: PartnerLogo[] = [
  { name: "Manipal", src: "/partners/institutions/manipal.webp", alt: "Manipal logo" },
  { name: "Ramaiah", src: "/partners/institutions/ramaiah.webp", alt: "Ramaiah logo" },
  { name: "Akash", src: "/partners/institutions/akash.svg", alt: "Akash logo" },
  { name: "Rathinam", src: "/partners/institutions/rathinam.svg", alt: "Rathinam logo" },
  { name: "IMED", src: "/partners/institutions/imed.svg", alt: "IMED logo" },
  { name: "ISME", src: "/partners/institutions/isme.svg", alt: "ISME logo" },
  { name: "PES University", src: "/partners/institutions/pes.webp", alt: "PES University logo" },
  { name: "Alliance University", src: "/partners/institutions/alliance.webp", alt: "Alliance University logo" },
  { name: "Nitte", src: "/partners/institutions/nitte.webp", alt: "Nitte logo" },
  { name: "Bangalore", src: "/partners/institutions/bangalore.webp", alt: "Bangalore institution logo" },
  { name: "KLE", src: "/partners/institutions/kle.webp", alt: "KLE logo" },
  { name: "REVA University", src: "/partners/institutions/reva.webp", alt: "REVA University logo" },
  { name: "Chanakya", src: "/partners/institutions/chanakya.webp", alt: "Chanakya logo" },
  { name: "SAGE", src: "/partners/institutions/sage.webp", alt: "SAGE logo" },
  { name: "Nagarjuna Degree College", src: "/partners/institutions/nagarjuna.webp", alt: "Nagarjuna Degree College logo" },
  { name: "JGI", src: "/partners/institutions/jgi.webp", alt: "JGI logo" },
  { name: "East West", src: "/partners/institutions/east-west.webp", alt: "East West logo" },
  { name: "IFIM", src: "/partners/institutions/ifim.webp", alt: "IFIM logo" },
  { name: "ABBS", src: "/partners/institutions/abbs.webp", alt: "ABBS logo" },
];

export const corporatePartners: PartnerLogo[] = [
  { name: "Zoho", src: "/partners/corporate/zoho.webp", alt: "Zoho logo" },
  { name: "Acko", src: "/partners/corporate/acko.webp", alt: "Acko logo" },
  { name: "Kotak", src: "/partners/corporate/kotak.webp", alt: "Kotak logo" },
  { name: "ANZ", src: "/partners/corporate/anz.webp", alt: "ANZ logo" },
  { name: "Yes Bank", src: "/partners/corporate/yes-bank.webp", alt: "Yes Bank logo" },
  { name: "Cisco", src: "/partners/corporate/cisco.webp", alt: "Cisco logo" },
  { name: "LTIMindtree", src: "/partners/corporate/ltimindtree.webp", alt: "LTIMindtree logo" },
  { name: "Zimyo", src: "/partners/corporate/zimyo.webp", alt: "Zimyo logo" },
];

export const iipPartnerExamples = [
  {
    subject: "Financial Accounting",
    problem: "Streamlining accounting operations",
    partner: "Zoho",
    logo: "/partners/corporate/zoho-alt.webp",
  },
  {
    subject: "Software Engineering",
    problem: "How to apply AGILE methodology",
    partner: "LTIMindtree",
    logo: "/partners/corporate/ltimindtree.webp",
  },
  {
    subject: "Human Resource Management",
    problem: "Automating payroll management",
    partner: "Zimyo",
    logo: "/partners/corporate/zimyo.webp",
  },
  {
    subject: "Systematic Programming",
    problem: "Leveraging OS to run complex processes",
    partner: "Cisco",
    logo: "/partners/corporate/cisco.webp",
  },
] as const;

export const programCategoryMarks = [
  { name: "Commerce & Management", src: "/programs/commerce.webp" },
  { name: "Technology", src: "/programs/technology.webp" },
  { name: "Food Science", src: "/programs/food-science.webp" },
  { name: "Premium Certification", src: "/programs/premium-certification.webp" },
] as const;

export const partnersDisclaimer =
  "Names and logos are shown for reference and do not imply endorsement or guaranteed hiring outcomes.";
