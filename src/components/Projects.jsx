import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FileSpreadsheet,
  Bug,
  ArrowUpRight,
  BookOpen,
  Gamepad2,
  Box,
  Smartphone,
  PenTool,
  Globe,
} from "lucide-react";
import { fadeUp, fadeUpSmall, staggerContainer, viewportOnce } from "../motion";

// ─── SETUP ──────────────────────────────────────────────────────────────────
// Create a folder: public/projects/
// Then copy these files into it:
//   public/projects/dabreeder.png    ← DaBreeder screenshot
//   public/projects/godot.webp       ← Godot game screenshot
//   public/projects/android.webp     ← Android app screenshot
//   public/projects/library.jpeg     ← Library system screenshot
//   public/projects/figma.jpeg       ← Figma UI screenshot
// Projects without an image get a styled gradient placeholder automatically.
// ────────────────────────────────────────────────────────────────────────────

export const projects = [
  {
    title: "Internal Dashboard System",
    description:
      "Dashboard built with React + Tailwind, pulling live data from Laravel APIs backed by MySQL — built during my internship at ViewQwest Philippines.",
    tags: ["React", "Laravel", "MySQL", "Tailwind"],
    icon: LayoutDashboard,
    gradient: "from-violet-500 to-violet-800",
    emoji: "🖥️",
    category: "Internship",
    image: "/projects/dashboard.webp",
  },
  {
    title: "CSV Bulk Data Tool",
    description:
      "A CSV import/export feature for handling bulk data updates inside the dashboard, cutting down manual data entry for the team.",
    tags: ["Laravel", "PHP", "CRUD"],
    icon: FileSpreadsheet,
    gradient: "from-rose-500 to-pink-700",
    emoji: "📊",
    category: "Internship",
    image: "/projects/csv.webp",
  },
  {
    title: "API QA & Testing",
    description:
      "Tested REST API endpoints in Postman across the application, catching 10+ issues before they reached production.",
    tags: ["Postman", "REST API", "QA"],
    icon: Bug,
    gradient: "from-amber-400 to-orange-500",
    emoji: "🔍",
    category: "Internship",
    image: "/projects/endpoints.webp",
  },
  {
    title: "DaBreeder",
    description:
      "A web application for pet breeding management with parent matching and health record verification. Built to help responsible breeders find compatible matches and track health data.",
    tags: ["Web App", "PHP", "MySQL"],
    icon: Globe,
    gradient: "from-orange-400 to-amber-600",
    emoji: "🐾",
    category: "School",
    image: "/projects/dabreeder.png",
  },
  {
    title: "Library Management System",
    description:
      "A desktop library system built with Java and NetBeans. Features a login screen, full book catalog management, borrowing records, and a SQLite database backend for persistent storage.",
    tags: ["Java", "NetBeans", "SQLite", "Swing"],
    icon: BookOpen,
    gradient: "from-sky-500 to-blue-700",
    emoji: "📚",
    category: "School",
    image: "/projects/library.jpeg",
  },
  {
    title: "2D Platformer Game",
    description:
      "A 2D side-scrolling platformer built in Godot Engine with custom pixel-art sprites (Pink Man character), hand-crafted tile maps, multiple levels, and mechanics like double jump, collision detection, and enemy AI.",
    tags: ["Godot", "GDScript", "TileMap", "2D"],
    icon: Gamepad2,
    gradient: "from-emerald-500 to-teal-700",
    emoji: "🎮",
    category: "School",
    image: "/projects/godot.webp",
  },
  {
    title: "3D House Model",
    description:
      "An individual Blender modeling activity — designed and built a 3D house object complete with door, windows, and architectural details. Graded on overall design quality and spatial accuracy.",
    tags: ["Blender", "3D Modeling", "Mesh Design"],
    icon: Box,
    gradient: "from-stone-500 to-zinc-700",
    emoji: "🏠",
    category: "School",
    image: null,
  },
  {
    title: "Android SQLite App",
    description:
      "A 3-screen Android app built in Kotlin with Android Studio. Screen 1: Login. Screen 2: Register. Screen 3: A table displaying all SQLite database records. Submitted with full .kt files, XML layouts, and screenshots.",
    tags: ["Kotlin", "Android Studio", "SQLite", "XML"],
    icon: Smartphone,
    gradient: "from-pink-500 to-rose-700",
    emoji: "📱",
    category: "School",
    image: "/projects/android.webp",
  },
  {
    title: "Cherry Tomato – Figma UI",
    description:
      "Mobile UI/UX design for a Pomodoro productivity app. Designed in Figma with a landing page and 3 onboarding screens covering task organization, focus modes (Classic, Long Study, Quick Task), and visual progress tracking.",
    tags: ["Figma", "UI/UX", "Mobile Design", "Prototyping"],
    icon: PenTool,
    gradient: "from-fuchsia-500 to-purple-700",
    emoji: "🍅",
    category: "School",
    image: "/projects/figma.jpeg",
  },
];

const categoryColors = {
  Internship: "bg-violet-500/20 text-violet-300 border border-violet-400/30",
  School: "bg-rose-500/20 text-rose-300 border border-rose-400/30",
  Personal: "bg-amber-500/20 text-amber-300 border border-amber-400/30",
};

function ProjectCard({ project, index }) {
  const {
    title,
    description,
    tags,
    icon: Icon,
    gradient,
    emoji,
    category,
    image,
  } = project;

  return (
    <motion.div
      variants={fadeUpSmall}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl bg-[var(--color-surface)] border border-[var(--color-surface-deep)] hover:border-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300"
    >
      {/* ── Image area ── */}
      <div className="relative overflow-hidden" style={{ height: "180px" }}>
        {image ? (
          <>
            <img
              src={image}
              alt={`${title} screenshot`}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            {/* Subtle dark veil on hover */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
          </>
        ) : (
          /* Gradient placeholder */
          <div
            className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
          >
            <div className="flex flex-col items-center gap-3 opacity-75">
              <span className="text-5xl drop-shadow-lg">{emoji}</span>
              <span
                className="inline-grid place-items-center rounded-xl bg-white/20 backdrop-blur-sm"
                style={{ width: "44px", height: "44px" }}
              >
                <Icon size={22} className="text-white" />
              </span>
            </div>
          </div>
        )}

        {/* Category badge — bottom right of image */}
        <div className="absolute bottom-3 right-3">
          <span
            className={`inline-block font-mono text-[10px] px-2.5 py-1 rounded-full backdrop-blur-sm ${categoryColors[category]}`}
          >
            {category}
          </span>
        </div>

        {/* Arrow icon — top right on hover */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300">
          <div className="w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <ArrowUpRight size={14} className="text-white" />
          </div>
        </div>
      </div>

      {/* ── Card body ── */}
      <div className="p-5">
        <h3 className="font-display font-bold text-[var(--color-ink)] text-base mb-2 leading-tight">
          {title}
        </h3>
        <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-4 line-clamp-3">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] bg-[var(--color-bg)] text-[var(--color-ink)] rounded-lg px-2.5 py-1 border border-[var(--color-surface-deep)] hover:-translate-y-0.5 transition-transform"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-500/8 rounded-full blur-[120px] -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate="show"
          className="mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-violet)] mb-4"
          >
            Featured work
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-bold text-[var(--color-ink)] mb-4 leading-tight"
          >
            Real features I{" "}
            <span className="gradient-text">built and shipped.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-[var(--color-muted)] text-xl max-w-2xl"
          >
            Internship projects, school work, and personal explorations.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="text-center mt-14"
        >
          <p className="text-[var(--color-muted)] font-mono text-sm">
            Personal projects coming soon —{" "}
            <span className="text-violet">exploring Next.js & TypeScript</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
