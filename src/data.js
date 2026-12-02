export const LINKS = { email: "shivbamzai96@gmail.com", li: "https://www.linkedin.com/in/shiv-bamzai", gh: "https://github.com/bamzai-shiv" };

export const NAV = ["About", "Experience", "Projects", "Skills", "Contact"];

export const PROJECTS = [
  { name: "Network monitoring platform", line: "One dashboard for live network topology, device inventory and port-level configuration.",
    tags: ["React", "React Flow", "Node.js", "Express", "net-snmp"],
    points: ["Built the interactive topology view with React Flow to show connected devices in real time.", "Wrote Node.js services that discover devices, collect SNMP metrics and map neighbour relationships.", "Designed role-based access control and security groups to limit device visibility and actions per user."] },
  { name: "Kubernetes observability platform", line: "Real-time dashboards for clusters, nodes and pods.",
    tags: ["React", "Node.js", "Express", "Prometheus", "PromQL"],
    points: ["Built dashboards that show live CPU, memory, GPU, network and pod metrics with low-latency updates.", "Created Express services that aggregate infrastructure telemetry and expose it through REST APIs.", "Used PromQL queries so teams can find performance issues and troubleshoot faster."] },
  { name: "Traffic analytics dashboard", line: "Monitoring and reporting for real-time vehicle traffic data.",
    tags: ["React", "Node.js", "Express", "REST APIs"],
    points: ["Developed the complete React dashboard, including average-speed calculations and reports.", "Designed REST APIs in Node.js and Express to process and serve analytics data.", "Added interactive visualizations and tuned dashboard performance."] },
  { name: "AITech Labs website and AI tools", line: "The company’s official site, plus internal chatbot tools for HR.",
    tags: ["React", "JavaScript", "LLM integration", "UI/UX"],
    points: ["Led the site from scratch: brand identity, UI/UX and frontend architecture.", "Built reusable components and shared design patterns that sped up new features.", "Built chatbot interfaces for HR automation, resume analysis and AI-assisted interview generation, working with ML engineers on the LLM integration."] },
];

export const SKILLS = [
  ["Frontend", ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive design"]],
  ["Backend and data", ["Node.js", "Express.js", "REST APIs", "Prometheus and PromQL", "net-snmp"]],
  ["AI", ["LLM integration", "Chatbot interfaces", "Resume analysis tools"]],
  ["Design", ["Figma", "Adobe Creative Suite", "UI/UX design", "Graphic design", "Usability testing", "User research", "Information architecture"]],
];
