
import { FiCpu, FiGlobe, FiDatabase } from "react-icons/fi";

export const projects = [
  {
    id: 1,
    number: "01",
    title: "NEXORA AI",
    category: "AI & Web Application",
    description:
      "An AI-powered application project focused on creating an interactive user experience with a modern frontend and backend architecture.",
    technologies: ["React", "Python", "FastAPI", "MySQL"],
    icon: FiCpu,
    status: "In Development",
    github: "",
    live: "",
  },
  {
    id: 2,
    number: "02",
    title: "DEVSPACE",
    category: "Developer Portfolio",
    description:
      "A modern developer portfolio concept featuring a futuristic interface, responsive layouts, and smooth animations.",
    technologies: ["React", "JavaScript", "CSS", "Framer Motion"],
    icon: FiGlobe,
    status: "Portfolio Project",
    github: "",
    live: "",
  },
  {
    id: 3,
    number: "03",
    title: "RAJURI MILK",
    category: "Business Website",
    description:
      "A dairy business website project designed to present business information through a clean and accessible web interface.",
    technologies: ["HTML", "CSS", "JavaScript", "Cloudflare Pages"],
    icon: FiDatabase,
    status: "Deployed",
    github: "",
    live: "",
  },
];
