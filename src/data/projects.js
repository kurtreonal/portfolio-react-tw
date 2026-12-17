import apm from "../assets/apmcustoms.jpg";
import echarting from "../assets/echarting.jpg";
import quesys from "../assets/quesys.jpg";
import floorplanAi from "../assets/floorplan-ai.jpg";
import gym from "../assets/gymmanagement.jpg";
import studentInfo from "../assets/studentinfo.jpg";
import humss from "../assets/hummsArtMuseum.jpg";

const GH = "https://github.com/kurtreonal/";

/**
 * Featured work. `image` is a screenshot; a project without one shows a
 * labelled picture slot until a real screenshot is added.
 */
export const FEATURED = [
  {
    slug: "apm-customs",
    title: "APM Customs",
    category: "Client website",
    year: 2026,
    desc: "The public website for APM Customs Brokerage, a customs clearance and logistics firm running since 2011. Built as a fast static site with English, Chinese and Japanese versions.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: apm,
    live: "https://apmcb.com/",
    repo: GH + "apm-customs-website",
  },
  {
    slug: "floorplan-ai",
    title: "Floorplan AI",
    category: "AI thesis system",
    year: 2026,
    desc: "Our thesis system for VED Electrical Services. Upload a floor plan, review what the AI detects, and get a synced 2D/3D electrical layout, wiring routes, a bill of materials and a cost estimate.",
    tags: ["Python", "FastAPI", "React", "Three.js", "YOLO"],
    image: floorplanAi,
    liveLabel: "Live demo",
    live: "https://ai-floorplan-analysis.vercel.app",
    repo: GH + "ai-floorplan-analysis",
  },
  {
    slug: "e-charting",
    title: "E-Charting",
    category: "Healthcare system",
    year: 2025,
    desc: "A charting system for patients and nurses: create, manage and share patient charts digitally instead of on paper.",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    image: echarting,
    repo: GH + "E-Charting",
  },
  {
    slug: "a-promise-kept",
    title: "A Promise Kept",
    category: "Game in development",
    year: 2026,
    desc: "Unnamed Fantasy: A Promise Kept, a fantasy game I am building in the Godot engine.",
    tags: ["Godot", "GDScript"],
    placeholder: "A Promise Kept gameplay still",
    repo: GH + "Unnamed-Fantasy-A-Promise-Kept",
  },
  {
    slug: "queueing-system",
    title: "Queueing System",
    category: "Web app",
    year: 2025,
    desc: "A queueing system that manages the flow of students and cuts waiting times at service counters.",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    image: quesys,
    live: "https://queueing-system-woad.vercel.app",
    repo: GH + "Queueing-System",
  },
];

/**
 * The rest of the archive, shown as a hover list with a floating preview:
 * the screenshot when there is one, otherwise a card naming the repository.
 */
export const ARCHIVE = [
  { title: "IoT Dashboard", category: "Dashboard", year: 2026, tech: "HTML · JS", href: GH + "iot-dashboard" },
  { title: "Accounting System", category: "Business system", year: 2026, tech: "PHP", href: GH + "accounting-system" },
  { title: "Pascua", category: "Godot game", year: 2026, tech: "GDScript", href: GH + "Pascua" },
  { title: "Gym Management", category: "Membership & shop", year: 2025, tech: "PHP · MySQL", image: gym, href: GH + "gym_management" },
  { title: "Student Information System", category: "Records system", year: 2025, tech: "PHP · MySQL", image: studentInfo, repo: "Student_Information_Management_System", href: "https://student-information-management-syst-three.vercel.app" },
  { title: "Art Gallery", category: "Desktop UI", year: 2025, tech: "Java", href: GH + "Art-Gallery" },
  { title: "Hospital Medical Center", category: "Website", year: 2024, tech: "HTML · CSS", href: GH + "Hospital-Medical-Center" },
  { title: "Memory Card Game", category: "Game", year: 2024, tech: "Java", href: GH + "Memory-Card-Game" },
  { title: "Humss Arts Museum", category: "Website", year: 2023, tech: "Web", image: humss, href: GH + "Humss-Arts-Museum" },
];
