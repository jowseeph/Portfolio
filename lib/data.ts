// ✏️ EDIT THIS FILE: all site content lives here. Anything in [brackets] is a placeholder.
export const profile = {
  name: "Joseph Benedict T. Cescar",
  initials: "JC",
  role: "Information Technology student",
  course: "Bachelor of Science in Information Technology",
  school: "Northern Bukidnon State College",
  headline: "I build things for the web and I'm still learning how far that goes.",
  intro: "BSIT student at Northern Bukidnon State College, aiming to become a network specialist.",
  email: "[your.email@example.com]", // replace with your real email
  photo: "/profile.jpg", // file in /public
  github: "https://github.com/jowseeephh",
  links: [
    { label: "GitHub", href: "https://github.com/jowseeephh" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/your-handle" },
  ],
};

export const about = [
  "I'm a Bachelor of Science in Information Technology student at Northern Bukidnon State College, and I was an honor student in my first year.",
  "I like understanding how computers and networks connect and keeping them running reliably. I build web projects alongside my studies to practice and learn.",
];
export const interests = ["Computer networking", "Network administration", "Web development", "Learning new technologies"];
export const goals = "I want to become a network specialist: someone who designs, configures, and maintains secure, reliable networks. I'm building my foundation now through my IT courses and hands-on projects.";

export const education = [
  {
    school: "Northern Bukidnon State College", degree: "Bachelor of Science in Information Technology", period: "2023 – 2027 (expected graduation)",
    description: "I'm studying core IT topics such as programming, databases, web development, and networking, and I put them into practice through hands-on projects. My goal is to graduate ready for a career as a network specialist.",
    highlights: ["Honor student, 1st year", "Expected graduation: 2027", "Internship: January"],
  },
];

// Basic IT-student skills. Remove or add to match what you actually know.
export const skills: { group: string; items: string[] }[] = [
  { group: "Programming languages", items: ["Python", "Java", "JavaScript"] },
  { group: "Web development", items: ["HTML", "CSS", "Responsive design"] },
  { group: "Databases", items: ["SQL", "MySQL"] },
  { group: "Networking and systems", items: ["Networking fundamentals", "TCP/IP basics", "Computer troubleshooting"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code"] },
];

export type Project = { title: string; description: string; tech: string[]; image?: string; images?: { src: string; alt: string }[]; repo?: string; demo?: string };
export const projects: Project[] = [
  {
    title: "BULIG Quest",
    description: "A project by NBSC BSIT researchers supporting the Basa Manoleño – BULIG Reading Program in Manolo Fortich, Bukidnon. I was a Resource Speaker at the program's district orientation (Oct 30, 2026) and took part in its enhancement workshop as a BULIG Quest researcher (Nov 17–19, 2026).",
    tech: [],
    images: [
      { src: "/projects/bulig-participation.jpg", alt: "Certificate of Participation for BULIG Quest Researchers, November 17–19, 2026" },
      { src: "/projects/bulig-recognition.jpg", alt: "Certificate of Recognition as Resource Speaker, October 30, 2026" },
    ],
  },
];

// Shown only when the experience list below is empty.
export const experienceNote = "No work experience yet. My internship is scheduled for January.";

// Only real experience. Leave empty to show the note above.
export const experience: { title: string; org: string; period: string; points: string[] }[] = [
  {
    title: "Resource Speaker, BULIG-DMS and BULIG Gamified Reading Program",
    org: "Basa Manoleño, DepEd Manolo Fortich · Dalirig Elementary School",
    period: "October 30, 2026",
    points: [
      "Shared my knowledge as a Resource Speaker at the district orientation, implementation and utilization of BULIG-DMS and the BULIG Gamified Reading Program.",
      "Received a Certificate of Recognition.",
    ],
  },
  {
    title: "BULIG Quest Researcher (NBSC BSIT)",
    org: "Basa Manoleño – BULIG Reading Program workshop · Dahilayan, Manolo Fortich",
    period: "November 17–19, 2026",
    points: [
      "Took part in the enhancement and refinement of the Basa Manoleño – BULIG Reading Program.",
      "Received a Certificate of Participation.",
    ],
  },
];