export const personal = {
  name: "Seerat Irshad",
  title: "Full Stack Developer",
  subtitle: "ECE Engineer · MERN Stack · SDE Aspirant",
  tagline: "Building scalable web apps from New Delhi",
  email: "seeratirsh@gmail.com",
  github: "https://github.com/seeratirsh",
  linkedin: "https://linkedin.com/in/seeratirsh",
  cgpa: "8.47",
  university: "GD Goenka University",
  degree: "B.Tech Electronics & Communication Engineering",
  graduationYear: "2026",
  location: "New Delhi, India",
};

export const skills = [
  { category: "Languages", items: ["JavaScript", "Java", "C++", "HTML5", "CSS3", "SQL"] },
  { category: "Frontend", items: ["React.js", "EJS", "Bootstrap 5", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Passport.js"] },
  { category: "Databases", items: ["MongoDB", "MySQL", "Mongoose", "Atlas"] },
  { category: "Tools & Cloud", items: ["Git", "GitHub", "Render", "Cloudinary", "Razorpay", "Mapbox"] },
  { category: "Currently Learning", items: ["DSA in Java", "React Advanced", "System Design"] },
];

export const projects = [
  {
    id: 1,
    name: "RasmoRiwaz",
    tagline: "All-events booking platform",
    description:
      "A full-stack startup where users book banquet halls, venues, photography, catering, makeup artists & event planners for weddings, birthdays, and corporate events.",
    tech: ["Node.js", "Express", "MongoDB", "Razorpay", "Cloudinary", "Passport.js", "Nodemailer"],
    live: "https://the-rasmoriwaz.onrender.com",
    github: "https://github.com/seeratirsh",
    highlight: true,
    status: "LIVE",
  },
  {
    id: 2,
    name: "TaskFlow",
    tagline: "Team Task Manager",
    description:
      "Full-stack team task manager with auto-overdue detection, role-based admin middleware, and a clean Bootstrap 5 UI. Built as Ethara.AI's placement assignment.",
    tech: ["Node.js", "Express", "MongoDB", "Bootstrap 5", "EJS"],
    live: "https://taskflow-wfrl.onrender.com",
    github: "https://github.com/seeratirsh",
    highlight: false,
    status: "LIVE",
  },
  {
    id: 3,
    name: "TravelRush",
    tagline: "Airbnb-style listing platform",
    description:
      "Full-stack listing platform with interactive maps, image uploads, user authentication, and cloud-based storage. Extensively debugged across Render deployment.",
    tech: ["Node.js", "Express", "MongoDB", "Mapbox", "Cloudinary", "Passport.js"],
    live: null,
    github: "https://github.com/seeratirsh",
    highlight: false,
    status: "DEPLOYED",
  },
  {
    id: 4,
    name: "CampusRide",
    tagline: "Smart campus transport booking",
    description:
      "Campus transport booking system with role-based access, QR check-in, and admin dashboard. Built for Smart Campus Hackathon 2026 at SAU.",
    tech: ["Node.js", "Express", "MySQL", "EJS", "QR Code"],
    live: null,
    github: "https://github.com/seeratirsh",
    highlight: false,
    status: "HACKATHON",
  },
];

export const experience = [
  {
    role: "SDE Intern",
    company: "Nathiq Computer Electric Accessories Trading Co.",
    location: "Dubai, UAE",
    period: "Feb 2026 – May 2026",
    type: "INTERNSHIP",
    points: [
      "Built and deployed TravelRush, an Airbnb-style listing platform, as the primary internship project",
      "Implemented full authentication flow using Passport.js with Google OAuth and local strategies",
      "Integrated Cloudinary for image management and Mapbox for interactive property maps",
      "Resolved complex deployment issues on Render including trust proxy config, MongoDB Atlas URL encoding, and dependency conflicts",
    ],
  },
  {
    role: "Vice President",
    company: "Avishkar Student Innovation Council",
    location: "GD Goenka University",
    period: "2024 – Present",
    type: "LEADERSHIP",
    points: [
      "Lead innovation initiatives and tech workshops for 100+ students",
      "Organized Smart Campus Hackathon 2026 in collaboration with SAU",
      "Mentored junior students on full-stack web development and project building",
    ],
  },
];

export const certifications = [
  { name: "Oracle Cloud Infrastructure (OCI)", issuer: "Oracle" },
  { name: "Virtual Experience – Software Engineering", issuer: "JP Morgan (Forage)" },
  { name: "Virtual Experience – Technology Consulting", issuer: "Deloitte (Forage)" },
];
