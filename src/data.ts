import oldLogo from "./assets/old-logo.jpg";
import oldMovies from "./assets/old-movies.jpg";
import oldSchool from "./assets/old-it-school.jpg";
import oni from "./assets/oni-innovation.webp";
import uangku from "./assets/uangku.webp";
import roblox from "./assets/roblox-environment.webp";

export type Category = "Branding" | "Web Design" | "UI/UX" | "Digital" | "3D Environment";

export interface Project {
  id: string;
  no: string;
  title: string;
  subtitle: string;
  category: Category;
  year: string;
  medium: string;
  image: string;
  description: string;
  notes: string[];
  layout: string;
  aspect: string;
}

export const projects: Project[] = [
  {
    id: "oni-innovation",
    no: "01",
    title: "ONI Innovation",
    subtitle: "Brand identity & AI website concept",
    category: "Branding",
    year: "2026",
    medium: "Visual identity, logo concept & website presentation",
    image: oni,
    description:
      "An AI-focused technology brand concept built around the ideas “One Idea”, “One Light”, and “ONI Of Invasion”. The identity uses a lightbulb-inspired ONI symbol to represent how technology can help expand human ideas and creativity.",
    notes: ["First-place project in a school innovation competition", "Lightbulb-inspired ONI logo", "AI-focused brand and homepage concept"],
    layout: "md:col-span-7 md:row-span-2",
    aspect: "aspect-[16/10] md:aspect-auto md:min-h-[460px]",
  },
  {
    id: "uangku",
    no: "02",
    title: "UangKu",
    subtitle: "Personal finance mobile app",
    category: "UI/UX",
    year: "2026",
    medium: "Mobile app interface & product design",
    image: uangku,
    description:
      "A personal finance app concept designed to make everyday money management easier. UangKu brings expense tracking, financial summaries, budget envelopes, and savings goals into one mobile experience.",
    notes: ["Expense recording and history", "Budget envelopes for spending categories", "Dashboard for budgets and financial summaries"],
    layout: "md:col-span-5",
    aspect: "aspect-[4/5]",
  },
  {
    id: "roblox-environment",
    no: "03",
    title: "Nighttime City Scene",
    subtitle: "3D environment & visual composition",
    category: "3D Environment",
    year: "2026",
    medium: "3D environment scene",
    image: roblox,
    description:
      "A nighttime urban scene focused on atmosphere, lighting, scale, and composition. The view uses illuminated buildings, streetlights, and a low camera angle to create a cinematic city impression.",
    notes: ["Nighttime city setting", "Environmental lighting and composition", "Cinematic low-angle view"],
    layout: "md:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    id: "personal-logo",
    no: "04",
    title: "Personal Logo & Identity",
    subtitle: "A logo with meaning beyond appearance",
    category: "Branding",
    year: "2025",
    medium: "Logo design & brand applications · Figma",
    image: oldLogo,
    description:
      "A multimedia design project exploring a personal logo with a meaning behind the visual. The original presentation shows the identity applied across everyday items, including a shopping bag, cap, bottle, shirt, and bag.",
    notes: ["Personal logo concept", "Brand applications and merchandise mockups", "Completed 5 October 2025"],
    layout: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
  {
    id: "movie-pages",
    no: "05",
    title: "Movie Discovery Pages",
    subtitle: "A movie recommendation website concept",
    category: "Web Design",
    year: "2026",
    medium: "Website interface design · Figma",
    image: oldMovies,
    description:
      "A club project creating a movie page that groups recommendations into popular movies of the month, top movies of all time, and upcoming releases. The design focuses on organizing many movie choices into clear browsing sections.",
    notes: ["Popular movies section", "All-time favourites section", "Upcoming movies section · Completed 26 January 2026"],
    layout: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
  {
    id: "it-school-homepage",
    no: "06",
    title: "IT School Homepage",
    subtitle: "A school landing page concept",
    category: "Web Design",
    year: "2026",
    medium: "HTML, CSS & Visual Studio Code",
    image: oldSchool,
    description:
      "A club project to create a landing page for an IT school. The page brings school information and key details together in one interface, with attention to both user interface and user experience.",
    notes: ["School information landing page", "Content and navigation layout", "Completed 17 April 2026"],
    layout: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
];

export const categories: ("All" | Category)[] = ["All", "Branding", "Web Design", "UI/UX", "3D Environment"];
