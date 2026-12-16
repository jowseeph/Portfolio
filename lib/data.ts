// ✏️ EDIT THIS FILE: all site content lives here. Anything in [brackets] is a placeholder.
export const profile = {
  name: "Joseph Benedict T. Cescar",
  initials: "JC",
  role: "Information Technology student",
  course: "Bachelor of Science in Information Technology",
  school: "Northern Bukidnon State College",
  headline: "I build things for the web and I'm still learning how far that goes.",
  intro: "BSIT student at Northern Bukidnon State College, turning class projects into software people can actually use.",
  email: "[your.email@example.com]", // replace with your real email
  github: "https://github.com/jowseeephh",
  links: [
    { label: "GitHub", href: "https://github.com/jowseeephh" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/your-handle" },
  ],
};

export const about = [
  "I'm a Bachelor of Science in Information Technology student at Northern Bukidnon State College, and I enjoy building software from idea to working product.",
  "[Add a sentence or two about what got you into IT and the kinds of problems you like solving.]",
];
export const interests = ["[Interest 1]", "[Interest 2]", "[Interest 3]"];
export const goals = "[Describe your goals, e.g. the kind of developer role or projects you're aiming for.]";

export const education = [
  { school: "Northern Bukidnon State College", degree: "Bachelor of Science in Information Technology", period: "[Start year] – [Expected graduation year]", notes: ["[Add honors, relevant coursework, or thesis topic. Remove if not applicable.]"] },
];

// Leave `items` empty to show "Add skill" placeholders.
export const skills: { group: string; items: string[] }[] = [
  { group: "Programming languages", items: [] },
  { group: "Web development", items: [] },
  { group: "Databases", items: [] },
  { group: "Tools", items: ["Git", "GitHub"] },
];

// Add `image` (e.g. "/projects/buligquest.png"), `repo`, `demo` once you have them. Buttons appear only for links you provide.
export type Project = { title: string; description: string; tech: string[]; image?: string; repo?: string; demo?: string };
export const projects: Project[] = [
  { title: "BULIG Quest", description: "[Describe what BULIG Quest does, who it's for, and your role.]", tech: [] },
  { title: "Grand MF Arena Inventory Management System", description: "[Describe the inventory system: what it tracks and which problem it solves.]", tech: [] },
  { title: "Hiking Image Gallery", description: "[Describe the gallery: what it shows and how it works.]", tech: [] },
];

// Only real experience. Leave empty to show a placeholder card.
export const experience: { title: string; org: string; period: string; points: string[] }[] = [];
export const experienceNote = "No work experience yet. My internship is scheduled for January.";
