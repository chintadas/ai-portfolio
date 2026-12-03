export const siteConfig = {
  name: "Sailesh Chintada",
  blogTitle: "Sailesh's Field Notes",
  handle: "saileshchintada",
  role: "Software Engineer & AI Systems Builder",
  tagline:
    "Building reliable AI-native software, agent workflows, and developer tools.",
  bio: "I'm a software engineer exploring how foundation models reshape systems architecture, developer workflows, and product engineering. I write about evals, agent reliability, and shipping pragmatic AI.",
  location: "San Francisco, CA",
  email: "sailesh.chintada@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://saileshchintada.com",
  social: {
    github: "https://github.com/chintadas",
    x: "https://x.com/SaileshChintada",
    linkedin: "https://linkedin.com/in/sailesh_chintada",
  },
  about: {
    philosophy: [
      "Treat prompts, tool definitions, and context pipelines as first-class code—versioned, tested, and evaluated.",
      "Prefer deterministic scaffolding around probabilistic models. Good software engineering still wins.",
      "Measure what matters: task completion, latency budgets, and failure modes before chasing benchmarks.",
    ],
    focusAreas: [
      "Agentic workflows & tool-use reliability",
      "Automated evaluation harnesses & regression testing",
      "Low-latency inference & hybrid local/cloud architectures",
      "Developer tooling & human-in-the-loop UX",
    ],
  },
} as const;
