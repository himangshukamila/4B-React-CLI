export const CHEATSHEET = [
  { cmd: "react <name>", desc: "Scaffold a new Vite + React project", color: "#00fee6" },
  { cmd: "react . --ui", desc: "Launch browser UI configurator", color: "#d2bbff" },
  { cmd: "react run", desc: "Start dev server (network accessible)", color: "#00fee6" },
  { cmd: "react run --port 3000", desc: "Start dev server on custom port", color: "#00fee6" },
  { cmd: "react set --font", desc: "Scan, generate @font-face CSS & register local fonts", color: "#d2bbff" },
  { cmd: "react set --image", desc: "Scan public/images/ and export path constants mapping", color: "#d2bbff" },
  { cmd: "react env list", desc: "View all .env variables", color: "#fbbf24" },
  { cmd: "react env add KEY val", desc: "Add/update a .env variable", color: "#fbbf24" },
  { cmd: "react env remove KEY", desc: "Remove a variable from .env", color: "#fbbf24" },
  { cmd: "react make f <name>", desc: "Generate a React component file", color: "#7ee787" },
  { cmd: "react make dir <name>", desc: "Create a directory under src/", color: "#7ee787" },
  { cmd: "react asset", desc: "Scaffold public/assets structure", color: "#7ee787" },
  { cmd: "react doctor", desc: "Audit Node, npm & dependencies", color: "#fb923c" },
  { cmd: "react update", desc: "Check for outdated packages", color: "#fb923c" },
  { cmd: "react list -c", desc: "Show all available CLI commands", color: "#fb923c" },
  { cmd: "react watch", desc: "Intercept & log browser requests", color: "#58a6ff" },
  { 
    cmd: "react push", 
    desc: "Stage, commit (defaults to 'project setup via anshh CLI'), and push workspace to remote", 
    color: "#00fee6" 
  },
  { 
    cmd: "react push -m <msg>", 
    desc: "Stage, commit with a custom message, and push to origin", 
    color: "#d2bbff" 
  }
];
