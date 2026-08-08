export const techIconMap: Record<string, string> = {
  TypeScript: "typescript",
  JavaScript: "javascript",
  CSS: "css",
  HTML: "html5",
  Python: "python",
  React: "react",
  "Next.js": "nextdotjs",
  "Tailwind CSS": "tailwindcss",
  FastAPI: "fastapi",
  "Node.js": "nodedotjs",
  "node.js": "nodedotjs",
  Node: "nodedotjs",
  Express: "express",
  "Express.js": "express",
  "express.js": "express",
  Git: "git",
  git: "git",
  GitHub: "github",
  Docker: "docker",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  Graph: "graphql",
  GraphQL: "graphql",
  "Graph Algorithms": "grapheneos",
  Leaflet: "leaflet",
  FAISS: "meta",
  Vercel: "vercel",
  Postman: "postman",
  Figma: "figma",
  LLMs: "huggingface",
  Agents: "langchain",
  Streamlit: "streamlit",
  ESP32: "espressif",
  MobileNetV2: "tensorflow",
  "Google Generative AI": "google",
  "GitHub API": "github",
  Stripe: "stripe",
};

// Create a normalized lowercase map for flexible lookup
const lowerTechIconMap: Record<string, string> = Object.entries(techIconMap).reduce(
  (acc, [key, value]) => {
    acc[key.toLowerCase()] = value;
    return acc;
  },
  {} as Record<string, string>
);

export function getTechIcon(tech: string) {
  if (!tech) return null;
  return techIconMap[tech] ?? lowerTechIconMap[tech.trim().toLowerCase()] ?? null;
}

