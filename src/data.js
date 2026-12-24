// ─────────────────────────────────────────────────────────────
// Editable portfolio content — edit here, the site updates.
// ─────────────────────────────────────────────────────────────
export const PROFILE = {
  name: "Mohanasundaram V",
  roles: ["Java Developer", "React Developer", "Frontend Developer", "Full Stack Developer", "Software Engineer"],
  title: "Software Developer | Full Stack Developer",
  intro:
    "B.Tech Information Technology student building responsive, user-friendly web applications with Java, React and MySQL — and learning something new with every project I ship.",
  email: "sundaramm838@gmail.com",
  phone: "+91 8778704084",
  location: "Trichy, Tamil Nadu, India",
  cgpa: "7.69",
  socials: {
    github: "https://github.com/MOHANASUNDARAM12345",
    linkedin: "https://www.linkedin.com/in/mohanasundaram-v-237846356/",
    leetcode: "https://leetcode.com/u/MOHANASUNDARAM-V/",
    hackerrank: "https://www.hackerrank.com/profile/sundaramm838",
    codechef: "https://www.codechef.com/users/soon_willow_28",
  },
};

// Category → skills (no proficiency levels are claimed)
export const SKILL_GROUPS = [
  {
    num: "01", title: "Programming", note: "Strong foundations, problem-solving",
    icon: "bx bx-code-block",
    skills: [
      { icon: "devicon-java-plain colored", name: "Java" },
      { icon: "devicon-python-plain colored", name: "Python" },
    ],
  },
  {
    num: "02", title: "Frontend Development", note: "Interfaces & experiences for the web",
    icon: "bx bx-layout",
    skills: [
      { icon: "devicon-javascript-plain colored", name: "JavaScript" },
      { icon: "devicon-react-original colored", name: "React.js" },
      { icon: "devicon-html5-plain colored", name: "HTML5" },
      { icon: "devicon-css3-plain colored", name: "CSS3" },
    ],
  },
  {
    num: "03", title: "Backend & Databases", note: "Services, APIs and data",
    icon: "bx bx-data",
    skills: [
      { icon: "devicon-spring-original colored", name: "Spring Boot" },
      { icon: "bx bx-transfer-alt rest-icon", name: "REST APIs" },
      { icon: "devicon-mysql-plain colored", name: "MySQL" },
      { icon: "devicon-postgresql-plain colored", name: "PostgreSQL" },
    ],
  },
  {
    num: "04", title: "Tools & Collaboration", note: "My day-to-day developer workflow",
    icon: "bx bx-git-branch",
    skills: [
      { icon: "devicon-git-plain colored", name: "Git" },
      { icon: "devicon-github-original gh-icon", name: "GitHub" },
    ],
  },
];

export const PROJECTS = [
  {
    title: "Hotel Booking & Property Management System",
    category: "Full-Stack",
    icon: "bx bx-building-house",
    grad: "linear-gradient(135deg,#1d4ed8,#7c3aed 60%,#06b6d4)",
    problem: "Managing hotel properties and booking-related operations by hand is error-prone and hard to scale.",
    desc: "A full-stack college capstone system for managing hotel properties and booking operations, built with React.js, Spring Boot and PostgreSQL.",
    features: ["Property management for hotels", "Booking-related operations", "React frontend with a Spring Boot backend", "PostgreSQL-backed data storage"],
    tech: ["React.js", "Spring Boot", "PostgreSQL"],
    github: "https://github.com/MOHANASUNDARAM12345/MOHANASUNDARAM12345-hotel-booking-property-management",
    demo: "https://mohanasundaram-12345-hotel-booking.vercel.app",
    featured: true,
  },
  {
    title: "CampusSphere AI — College Information Assistant",
    category: "AI / Python",
    icon: "bx bx-bot",
    grad: "linear-gradient(135deg,#0ea5e9,#6366f1 55%,#a855f7)",
    problem: "Students struggle to find verified college information scattered across many sources.",
    desc: "An intelligent college FAQ assistant that answers only from approved FAQ information across 9 categories — and honestly says “information not available” instead of guessing.",
    features: ["Flask web assistant with search & category cards", "Matching CLI chatbot sharing the same answer logic", "Covers library, transport, hostel, placements, exams & more", "Rule-based honest answers — no invented facts"],
    tech: ["Python", "Flask"],
    github: "https://github.com/MOHANASUNDARAM12345/AI-PROJECT",
    demo: null,
  },
  {
    title: "Student Management System",
    category: "Java",
    icon: "bx bx-group",
    grad: "linear-gradient(135deg,#2563eb,#0891b2)",
    problem: "Student records need a structured system to manage them reliably.",
    desc: "A Java-based Student Management System developed as a team project through college Training & Placement activities, applying core Java concepts to managing student records.",
    features: ["Managing student records", "Built on OOP concepts", "File-handling based storage"],
    tech: ["Java", "OOP", "File Handling"],
    github: null,
    demo: null,
  },
  {
    title: "Contact Manager",
    category: "Frontend",
    icon: "bx bx-contact-book",
    grad: "linear-gradient(135deg,#7c3aed,#db2777)",
    problem: "Keeping contacts organised in a simple, fast interface.",
    desc: "A contact management web app built with React and JavaScript, practising component-based UI and state-driven interfaces.",
    features: ["React component-based interface", "JavaScript-driven interactivity"],
    tech: ["React.js", "JavaScript"],
    github: "https://github.com/MOHANASUNDARAM12345/contact-manager",
    demo: null,
  },
  {
    title: "Personal Portfolio Website",
    category: "Frontend",
    icon: "bx bx-globe",
    grad: "linear-gradient(135deg,#06b6d4,#3b82f6 60%,#8b5cf6)",
    problem: "A developer needs one polished place to present projects, skills and achievements.",
    desc: "This very portfolio — a premium, responsive React website showcasing my profile, technical skills, education, projects, certifications and achievements.",
    features: ["Reusable React components", "Dark / light themes", "Animated, fully responsive sections"],
    tech: ["React.js", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/MOHANASUNDARAM12345/portfolio",
    demo: null,
  },
  {
    title: "SIH26203 — Intelligent Device for the Commutation Sector",
    category: "Hackathon",
    icon: "bx bx-chip",
    grad: "linear-gradient(135deg,#f59e0b,#ef4444)",
    problem: "Improving the commutation sector with an intelligent device.",
    desc: "A team project for the Smart India Hackathon (SIH) under problem statement SIH26203, focused on creating an intelligent device for the commutation sector.",
    features: ["Team-based Smart India Hackathon entry", "Solution PDF submitted via the SIH portal"],
    tech: ["Smart India Hackathon"],
    github: null,
    demo: null,
    status: "PDF Submitted · Result Awaited",
  },
];

export const HIGHLIGHT_ACHIEVEMENTS = [
  { icon: "bx bx-trophy", tag: "UI Odyssey · REACH'26", title: "Second Place", text: "Won second place at UI Odyssey during REACH'26 — team of two, with Mohamed Yaseen. ₹1,600 cash prize." },
  { icon: "bx bx-star", tag: "AICTE", title: "5-Star Learning Assessment", text: "Earned 5-star achievements in OOP and PDS in the AICTE Student Learning Assessment." },
  { icon: "bx bx-leaf", tag: "Hackathon", title: "Bharat Builds Tour", text: "Participated in the Environmental Hacks Event 02 as part of the Bharat Builds Tour." },
  { icon: "bx bx-badge-check", tag: "Membership", title: "IAENG Member", text: "Member of the International Association of Engineers (IAENG)." },
];

export const EDUCATION = [
  { period: "2024 — 2028", qual: "B.Tech — Information Technology", inst: "J.J. College of Engineering and Technology, Trichy", detail: "Current CGPA: 7.69", status: "Pursuing", cls: "studying" },
  { period: "Completed", qual: "HSC (Class XII) — Computer Science", inst: "St. Antony's Higher Secondary School, Manjampatty, Manapparai", detail: "Marks: 467 / 600", status: "Completed", cls: "completed" },
  { period: "Completed", qual: "SSLC (Class X)", inst: "Infant Jesus Higher Secondary School, Maravanur, Manapparai", detail: "Marks: 413 / 500", status: "Completed", cls: "completed" },
];
