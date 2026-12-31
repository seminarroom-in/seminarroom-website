export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  type: "faculty" | "student";
  image?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Seminarroom has been a valuable partner in our efforts to ensure our students are career-ready upon graduation. The hands-on workshops and mentorship provided through the Industry Inspiration Program and Corporate Readiness Program have empowered our students.",
    name: "Dr. Harish Babu",
    role: "Principal, Nagarjuna Degree College",
    type: "faculty",
    image: "/speakers/harish-babu.webp",
  },
  {
    quote:
      "I have witnessed firsthand the positive impact of Seminarroom's Corporate Readiness Program on our students. The program equips them with the necessary skills and knowledge required to excel in the corporate world. The interactive workshops and mentorship sessions have empowered our students to confidently navigate job interviews and internships.",
    name: "Keerthan Kumar",
    role: "CEO, Soundarya Institute of Management and Science",
    type: "faculty",
    image: "/speakers/keerthan-kumar.webp",
  },
  {
    quote:
      "We took Seminarroom’s Industry Interface activities which happen to be one of the high end program that enhances Employability quotient of students. It is a must program for every Graduate student.",
    name: "Dr. B. G. Satyaprasad",
    role: "Director, G.T. Institute",
    type: "faculty",
  },
  {
    quote:
      "Driven by values, Seminarroom is able to uncover and connect unsettling gaps such as lack of enhanced industry exposure which have been hurting academia the most. Our students have greatly benefitted from this program.",
    name: "Naveen Kumar",
    role: "Principal, Jain College",
    type: "faculty",
  },
  {
    quote:
      "I am grateful for the 30-hour Value added course; the insights and skills acquired have significantly advanced our professional development. The trainer's instruction has been instrumental in our growth.",
    name: "Vinoshini",
    role: "M S Ramaiah University of Applied Sciences",
    type: "student",
  },
  {
    quote:
      "The trainers were outstanding. It was a good opportunity to learn about the significance of Digital marketing in the modern world. LinkedIn profile optimization and resume building were very helpful.",
    name: "Sangipogu Justus Benarji",
    role: "Soundarya Institute of Management & Sciences",
    type: "student",
  },
  {
    quote:
      "The Full Stack Development course was clearly presented, the class was very lively and the concepts were made easy to understand by our excellent instructors. I would like to take up many such courses from Seminarroom.",
    name: "Srushty Y S",
    role: "Dhanwantari Group of Institutions",
    type: "student",
  },
];

export type SuccessStory = {
  name: string;
  college: string;
  internship: string;
  image: string;
};

export const successStories: SuccessStory[] = [
  {
    name: "Genal",
    college: "Soundarya Institute of Management (MBA)",
    internship: "Digitosis",
    image: "/students/genal.webp",
  },
  {
    name: "Abhay Sinha",
    college: "Reva University (BBA 1st Sem)",
    internship: "3CANS",
    image: "/students/abhay-sinha.webp",
  },
  {
    name: "Lokesh Agarwal",
    college: "Manipal University, Jaipur",
    internship: "Blox.xyz",
    image: "/students/lokesh-agarwal.webp",
  },
  {
    name: "Yashas",
    college: "Soundarya Institute of Management (MBA)",
    internship: "Rego",
    image: "/students/yashas.webp",
  },
  {
    name: "Harshith P",
    college: "Soundarya Institute of Management (MBA)",
    internship: "Digitosis",
    image: "/students/harshith-p.webp",
  },
  {
    name: "Chinmayi E",
    college: "Nagarjuna Degree College (B.Com 6th Sem)",
    internship: "WLDD",
    image: "/students/chinmayi-e.webp",
  },
  {
    name: "Jerin Roy",
    college: "Reva University (BBA 1st Sem)",
    internship: "3CANS",
    image: "/students/jerin-roy.webp",
  },
];

export const studentTestimonials = testimonials.filter((item) => item.type === "student");
export const facultyTestimonials = testimonials.filter((item) => item.type === "faculty");
