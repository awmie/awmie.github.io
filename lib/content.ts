export interface Project {
  name: string
  index: string
  tagline: string
  description: string
  tech: string[]
  url: string
  status: "active" | "archived"
}

export const site = {
  name: "Amritava Kole",
  handle: "awmie",
  tagline: "Building AI, WebGL and real-time systems.",
  location: "India",
  role: "Developer",
  focus: ["AI", "WebGL", "Real-time Systems"],
  availability: "Open to interesting work",
  email: "amritavakole@gmail.com",
}

export const projects: Project[] = [
  {
    name: "kaoruko",
    index: "01",
    tagline: "Real-time reaction chat",
    description:
      "A live reaction chat with prompt limits — conversations that light up in real time, built around constrained AI responses.",
    tech: ["React", "AI", "Firebase"],
    url: "https://kaoruko.vercel.app/",
    status: "active",
  },
  {
    name: "blackhole-sim",
    index: "02",
    tagline: "Interactive black hole",
    description:
      "An interactive black hole simulation — gravitational lensing and physics rendered live in the browser with WebGL.",
    tech: ["Three.js", "WebGL", "Physics"],
    url: "https://awmie.github.io/blackhole/",
    status: "active",
  },
  {
    name: "groqchat-ui",
    index: "03",
    tagline: "Chain-of-thought research",
    description:
      "A research interface for chain-of-thought reasoning — exploring prompt engineering and reasoning traces on Groq.",
    tech: ["Prompt Engineering", "Groq", "Research"],
    url: "https://chatgroq.vercel.app/",
    status: "archived",
  },
  {
    name: "roulette-protocol",
    index: "04",
    tagline: "Three.js survival game",
    description:
      "A browser survival game — a tense, interactive ride through a Three.js scene.",
    tech: ["Three.js", "Game", "Interactive"],
    url: "https://ezroulette.vercel.app",
    status: "active",
  },
]

export const socials = [
  { name: "GitHub", handle: "@awmie", url: "https://github.com/awmie" },
  { name: "Twitter", handle: "@itsawme", url: "https://x.com/itsawme" },
  { name: "Email", handle: "amritavakole@gmail.com", url: "mailto:amritavakole@gmail.com" },
]

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Three.js",
  "WebGL",
  "Tailwind",
  "Firebase",
  "WebSockets",
]

export interface Photo {
  src: string
  alt: string
  title: string
}

export interface Collection {
  slug: string
  name: string
  location?: string
  blurb?: string
  cover?: string
  photos: Photo[]
}

/* Homepage "Selected frames" — the curated set shown in the BounceCards stack.
   Photos live in /public/photos (resized to 800×800 squares). */
export const photos: Photo[] = [
  {
    src: "/photos/frame-1.jpg",
    title: "Shimmering Mountain Lake",
    alt: "Sunlight glimmers on a wide lake framed by dark, silhouetted mountains under a dim sky.",
  },
  {
    src: "/photos/frame-2.jpg",
    title: "Rushing Mountain Stream",
    alt: "White water rushes over a stony riverbed, surrounded by steep pine-covered slopes.",
  },
  {
    src: "/photos/frame-3.jpg",
    title: "Snowy Mountain Peaks",
    alt: "Snow-capped mountain peaks rise sharply behind dark alpine ridges with lingering snow patches.",
  },
  {
    src: "/photos/frame-4.jpg",
    title: "Feline in Foliage",
    alt: "A sleek black cat with bright yellow eyes looks forward beneath feathery green tree foliage.",
  },
]

/* Photography collections. Empty collections stay hidden on the /photography/
   index until they have photos — drop event shots in /public/photos and list
   them under the matching collection (src, title, alt). */
export const collections: Collection[] = [
  {
    slug: "selected-frames",
    name: "Selected frames",
    photos,
  },
  {
    slug: "ota-tokyo-2026",
    name: "OTA Tokyo 2026",
    location: "Yashobhoomi, Delhi",
    photos: [],
  },
  {
    slug: "delhi-comic-con-2026",
    name: "Delhi Comic Con 2026",
    photos: [],
  },
  {
    slug: "konnichiwa-japan",
    name: "Konnichiwa Japan",
    location: "Saket, Delhi",
    photos: [],
  },
]
