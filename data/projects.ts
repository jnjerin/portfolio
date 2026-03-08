export type ProjectStatus =
  | "Live"
  | "Case Study"
  | "Private"
  | "In Development";
export type ProjectTag =
  | "Open Source"
  | "AI/ML"
  | "Cloud Architecture"
  | "Full-Stack"
  | "Client Work";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  architecture: string;
  decisions: string[];
  challenges: string[];
  improvements: string[];
  techStack: string[];
  tags: ProjectTag[];
  status: ProjectStatus;
  githubUrl?: string;
  liveUrl?: string;
  demoVideoUrl?: string;
  thumbnail: string;
  images?: string[];
  liveButtonLabel?: string;
  githubButtonLabel?: string;
}

export const projects: Project[] = [
  {
    id: "brandit",
    title: "AI-Powered Marketing Copy Generator",
    tagline:
      "Serverless platform for instant brand and marketing content generation",
    description:
      "A cutting-edge AI-powered marketing platform that revolutionizes how businesses create their brand content. Built with Next.js and AWS serverless infrastructure, this application empowers users to generate professional brand and marketing copy instantly through OpenAI's powerful API.",
    problem:
      "Businesses spend significant time crafting marketing copy. Manual copywriting is time-consuming, inconsistent, and expensive. This tool automates the process while maintaining quality and brand voice.",
    architecture:
      "Frontend: Next.js with React for interactive UI. Backend: AWS Lambda functions with API Gateway for serverless compute. Database: DynamoDB for user data and history. OpenAI API for content generation. Vercel for deployment with automatic CI/CD.",
    decisions: [
      "Used Next.js for server-side rendering and API routes to reduce backend complexity",
      "Chose AWS Lambda for cost-efficient, scalable processing without managing servers",
      "Implemented DynamoDB for fast, scalable NoSQL database with automatic scaling",
      "Used OpenAI API instead of building ML models to focus on product, not infrastructure",
      "Stored generation history in DynamoDB for user reference and analytics",
    ],
    challenges: [
      "Handling variable OpenAI API response times (100ms-5s) without blocking UI",
      "Managing API costs with high usage volume",
      "Ensuring consistent quality across different copy types",
      "Rate limiting to prevent abuse while maintaining good UX",
    ],
    improvements: [
      "Add prompt templates system for custom copy generation",
      "Implement user editing history with version control",
      "Add A/B testing framework for generated copy comparison",
      "Create team collaboration features with role-based access",
      "Build analytics dashboard tracking generated content performance",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "OpenAI API",
      "AWS Lambda",
      "DynamoDB",
      "API Gateway",
    ],
    tags: ["Full-Stack", "AI/ML", "Cloud Architecture"],
    status: "Live",
    githubUrl: "https://github.com/jnjerin/brandit",
    liveUrl: "https://brandit-beta.vercel.app/",
    thumbnail: "/branditbg.png",
  },
  {
    id: "hyperledger-fablo",
    title: "Hyperledger Fablo",
    tagline:
      "Automation tool for generating and running Hyperledger Fabric blockchain networks on Docker and Kubernetes",
    description:
      "Fablo is an open-source tool maintained by the Hyperledger Foundation that automates the setup, deployment, and management of Hyperledger Fabric blockchain networks. It eliminates complex manual configuration by generating Docker and Kubernetes deployments from simple configuration files.",
    problem:
      "Setting up Hyperledger Fabric networks requires extensive knowledge of blockchain concepts, Docker, Kubernetes, and certificate management. This steep learning curve slows down development and increases errors. Teams need a tool that abstracts complexity while remaining powerful.",
    architecture:
      "CLI tool written in TypeScript/Node.js. Configuration parsing and code generation. Docker Compose and Kubernetes manifest generation. Integration with GitHub Actions for CI/CD. Support for multiple consensus mechanisms.",
    decisions: [
      "Built CLI-first approach for ease of use and automation",
      "Implemented configuration-driven code generation for reproducibility",
      "Added both Docker Compose (development) and Kubernetes (production) support",
      "Used GitHub Actions for automated testing and CI/CD",
      "Created comprehensive documentation with examples",
    ],
    challenges: [
      "Supporting multiple Hyperledger Fabric versions simultaneously",
      "Balancing simplicity with advanced customization needs",
      "Managing certificate and key generation securely",
      "Testing across different Kubernetes distributions and versions",
      "Maintaining backward compatibility as Fabric evolves",
    ],
    improvements: [
      "Add interactive CLI wizard for network configuration",
      "Implement auto-upgrade for existing deployments",
      "Add built-in monitoring and observability stack",
      "Create visual network topology editor",
      "Build marketplace for community chaincode templates",
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "Docker",
      "Kubernetes",
      "Hyperledger Fabric",
      "Bash",
      "GitHub Actions",
    ],
    tags: ["Open Source", "Cloud Architecture"],
    status: "Live",
    githubUrl: "https://github.com/hyperledger-labs/fablo",
    liveUrl: "https://github.com/hyperledger-labs/fablo",
    thumbnail: "/branditbg.png",
    liveButtonLabel: "View Project",
    githubButtonLabel: "My Contributions",
  },
  {
    id: "adoptium-aqa",
    title: "Eclipse Adoptium AQAvit",
    tagline:
      "Test suite for verifying the quality of Adoptium's OpenJDK binary distributions",
    description:
      "AQAvit is Eclipse Adoptium's comprehensive quality assurance test suite that verifies the integrity, performance, and compatibility of OpenJDK binaries across different platforms and configurations. It ensures that Adoptium's open-source Java distributions meet enterprise-grade quality standards.",
    problem:
      "OpenJDK quality varies across different distributions and builds. Organizations need confidence that their Java runtime is reliable and compatible. There was no comprehensive, community-maintained test suite to verify Java distribution quality.",
    architecture:
      "Distributed test framework across multiple platforms (Windows, Linux, macOS). Docker-based testing for consistency. GitHub Actions for CI/CD orchestration. Test result aggregation and reporting.",
    decisions: [
      "Built modular test framework for easy expansion",
      "Implemented parallel test execution across multiple machines",
      "Used Docker for test environment isolation and reproducibility",
      "Automated test execution on every build via GitHub Actions",
      "Created detailed test reporting for visibility into quality metrics",
    ],
    challenges: [
      "Testing across 10+ different operating systems and architectures",
      "Managing long-running test suites (some take 10+ hours)",
      "Handling flaky tests in distributed systems",
      "Maintaining test compatibility across Java versions",
      "Coordinating with enterprise partners and maintainers",
    ],
    improvements: [
      "Implement machine learning for flaky test detection",
      "Add performance regression detection",
      "Create automated bug reproduction for failing tests",
      "Build benchmark comparison across Java versions",
      "Add visual dashboards for historical trend analysis",
    ],
    techStack: [
      "Java",
      "Bash",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Python",
      "Linux",
    ],
    tags: ["Open Source"],
    status: "Live",
    githubUrl: "https://github.com/adoptium/aqa-tests",
    liveUrl: "https://github.com/adoptium/aqa-tests",
    thumbnail: "/branditbg.png",
    liveButtonLabel: "View Project",
    githubButtonLabel: "My Contributions",
  },
];

export const uniqueTags: ProjectTag[] = [
  "Open Source",
  "AI/ML",
  "Cloud Architecture",
  "Full-Stack",
  "Client Work",
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find((project) => project.id === id);
};

export const filterProjectsByTag = (tag: ProjectTag | null): Project[] => {
  if (!tag) return projects;
  return projects.filter((project) => project.tags.includes(tag));
};

export const getStatusColor = (
  status: ProjectStatus
): { bg: string; text: string } => {
  switch (status) {
    case "Live":
      return { bg: "bg-green-500/10", text: "text-green-400" };
    case "Case Study":
      return { bg: "bg-blue-500/10", text: "text-blue-400" };
    case "In Development":
      return { bg: "bg-yellow-500/10", text: "text-yellow-400" };
    case "Private":
      return { bg: "bg-gray-500/10", text: "text-gray-400" };
  }
};
