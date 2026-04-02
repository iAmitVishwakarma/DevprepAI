export interface Topic {
  id: string;
  name: string;
  description?: string;
}

export interface Level {
  id: number;
  title: string;
  category: string;
  topics: Topic[];
}

export const CURRICULUM: Level[] = [
  {
    id: 0,
    title: "Computer + Internet Deep Basics",
    category: "Basics",
    topics: [
      { id: "0-1", name: "How Computer Works (CPU, RAM)" },
      { id: "0-2", name: "What is OS?" },
      { id: "0-3", name: "How Browser Works" },
      { id: "0-4", name: "HTTP vs HTTPS" },
      { id: "0-5", name: "What is DNS?" },
      { id: "0-6", name: "URL Structure" },
      { id: "0-7", name: "Client vs Server" },
      { id: "0-8", name: "Request-Response Cycle" },
      { id: "0-9", name: "IP Addresses & Ports" },
      { id: "0-10", name: "Internet Protocols (TCP/UDP)" }
    ]
  },
  {
    id: 1,
    title: "HTML (Structure + SEO)",
    category: "Frontend",
    topics: [
      { id: "1-1", name: "Basic Tags & Structure" },
      { id: "1-2", name: "Forms & Input Types" },
      { id: "1-3", name: "Form Validation (HTML5)" },
      { id: "1-4", name: "Semantic HTML" },
      { id: "1-5", name: "Accessibility (Alt, ARIA)" },
      { id: "1-6", name: "SEO Basics (Meta Tags)" },
      { id: "1-7", name: "HTML Media (Video, Audio)" },
      { id: "1-8", name: "Tables & Lists" },
      { id: "1-9", name: "Attributes & Global Props" },
      { id: "1-10", name: "Best Practices & Validation" }
    ]
  },
  {
    id: 2,
    title: "CSS (Advanced Styling)",
    category: "Frontend",
    topics: [
      { id: "2-1", name: "Box Model" },
      { id: "2-2", name: "Flexbox Deep Dive" },
      { id: "2-3", name: "CSS Grid Deep Dive" },
      { id: "2-4", name: "Positioning (Relative, Absolute, Fixed)" },
      { id: "2-5", name: "Responsive Design Principles" },
      { id: "2-6", name: "Media Queries" },
      { id: "2-7", name: "Animations & Keyframes" },
      { id: "2-8", name: "CSS Variables (Custom Properties)" },
      { id: "2-9", name: "Tailwind CSS Basics" },
      { id: "2-10", name: "CSS Preprocessors (SASS/SCSS)" }
    ]
  },
  {
    id: 3,
    title: "JavaScript Core",
    category: "JavaScript",
    topics: [
      { id: "3-1", name: "Variables (var, let, const)" },
      { id: "3-2", name: "Data Types & Type Conversion" },
      { id: "3-3", name: "Functions & Scope" },
      { id: "3-4", name: "Arrays & Array Methods" },
      { id: "3-5", name: "Objects & Prototypes" },
      { id: "3-6", name: "Loops (for, while, forEach)" },
      { id: "3-7", name: "Conditionals (if, switch, ternary)" },
      { id: "3-8", name: "DOM Manipulation" },
      { id: "3-9", name: "Events & Event Listeners" },
      { id: "3-10", name: "ES6+ Features (Arrow, Destructuring)" }
    ]
  },
  {
    id: 4,
    title: "JavaScript Advanced & Internals",
    category: "JavaScript",
    topics: [
      { id: "4-1", name: "Closures & Lexical Scope" },
      { id: "4-2", name: "Hoisting & Temporal Dead Zone" },
      { id: "4-3", name: "Event Loop & Task Queue" },
      { id: "4-4", name: "Callbacks & Higher Order Functions" },
      { id: "4-5", name: "Promises & Promise Methods" },
      { id: "4-6", name: "Async/Await" },
      { id: "4-7", name: "Fetch API & AJAX" },
      { id: "4-8", name: "Error Handling (Try/Catch)" },
      { id: "4-9", name: "Call, Apply, Bind" },
      { id: "4-10", name: "This Keyword & Context" }
    ]
  },
  {
    id: 5,
    title: "Browser Internals & JS Engine",
    category: "JavaScript",
    topics: [
      { id: "5-1", name: "Event Bubbling & Capturing" },
      { id: "5-2", name: "Call Stack & Memory Heap" },
      { id: "5-3", name: "Garbage Collection" },
      { id: "5-4", name: "Execution Context" },
      { id: "5-5", name: "V8 Engine Basics" },
      { id: "5-6", name: "Critical Rendering Path" },
      { id: "5-7", name: "Web APIs vs JS Engine" },
      { id: "5-8", name: "Storage (Local, Session, Cookies)" },
      { id: "5-9", name: "Service Workers (Intro)" },
      { id: "5-10", name: "Performance Profiling" }
    ]
  },
  {
    id: 6,
    title: "Git + GitHub (Real Use)",
    category: "Tools",
    topics: [
      { id: "6-1", name: "Git Init & Config" },
      { id: "6-2", name: "Add, Commit, Status" },
      { id: "6-3", name: "Push & Pull" },
      { id: "6-4", name: "Branching Strategy" },
      { id: "6-5", name: "Merging & Rebase" },
      { id: "6-6", name: "Merge Conflicts" },
      { id: "6-7", name: "Pull Requests & Code Review" },
      { id: "6-8", name: "Git Stash & Amend" },
      { id: "6-9", name: "GitHub Actions (Intro)" },
      { id: "6-10", name: "Open Source Contribution Flow" }
    ]
  },
  {
    id: 7,
    title: "Frontend (React Complete)",
    category: "Frontend",
    topics: [
      { id: "7-1", name: "React Components (Functional)" },
      { id: "7-2", name: "JSX & Rendering" },
      { id: "7-3", name: "Props & Prop Drilling" },
      { id: "7-4", name: "State Management (useState)" },
      { id: "7-5", name: "Side Effects (useEffect)" },
      { id: "7-6", name: "Refs (useRef)" },
      { id: "7-7", name: "Memoization (useMemo, useCallback)" },
      { id: "7-8", name: "React Router & Navigation" },
      { id: "7-9", name: "API Integration in React" },
      { id: "7-10", name: "Forms in React (Controlled/Uncontrolled)" }
    ]
  },
  {
    id: 8,
    title: "Frontend Advanced",
    category: "Frontend",
    topics: [
      { id: "8-1", name: "Performance Optimization" },
      { id: "8-2", name: "Lazy Loading & Suspense" },
      { id: "8-3", name: "Code Splitting" },
      { id: "8-4", name: "Custom Hooks" },
      { id: "8-5", name: "Context API" },
      { id: "8-6", name: "Redux Toolkit Basics" },
      { id: "8-7", name: "React Query (TanStack Query)" },
      { id: "8-8", name: "Error Boundaries" },
      { id: "8-9", name: "Higher Order Components (HOC)" },
      { id: "8-10", name: "Portals & Fragments" }
    ]
  },
  {
    id: 9,
    title: "UI/UX + Animation",
    category: "Design",
    topics: [
      { id: "9-1", name: "Tailwind CSS Advanced" },
      { id: "9-2", name: "Framer Motion Basics" },
      { id: "9-3", name: "Framer Motion Layout Animations" },
      { id: "9-4", name: "GSAP Intro" },
      { id: "9-5", name: "Three.js Basics" },
      { id: "9-6", name: "Responsive UI Patterns" },
      { id: "9-7", name: "UX Principles (Hierarchy, Contrast)" },
      { id: "9-8", name: "Design Systems (Intro)" },
      { id: "9-9", name: "Dark Mode Implementation" },
      { id: "9-10", name: "Micro-interactions" }
    ]
  },
  {
    id: 10,
    title: "Backend (Node + Express)",
    category: "Backend",
    topics: [
      { id: "10-1", name: "Node.js Basics & Architecture" },
      { id: "10-2", name: "NPM & Package Management" },
      { id: "10-3", name: "Express Server Setup" },
      { id: "10-4", name: "Routing in Express" },
      { id: "10-5", name: "Middleware Concept" },
      { id: "10-6", name: "REST API Principles" },
      { id: "10-7", name: "Request & Response Objects" },
      { id: "10-8", name: "Environment Variables (dotenv)" },
      { id: "10-9", name: "File System Module (fs)" },
      { id: "10-10", name: "Event Emitters" }
    ]
  },
  {
    id: 11,
    title: "Database (MongoDB/NoSQL)",
    category: "Database",
    topics: [
      { id: "11-1", name: "NoSQL vs SQL" },
      { id: "11-2", name: "MongoDB Basics (Atlas/Compass)" },
      { id: "11-3", name: "Mongoose & Schema Design" },
      { id: "11-4", name: "CRUD Operations" },
      { id: "11-5", name: "Data Relationships (Embedding/Referencing)" },
      { id: "11-6", name: "Indexing Basics" },
      { id: "11-7", name: "Aggregation Pipeline" },
      { id: "11-8", name: "Database Security" },
      { id: "11-9", name: "Transactions in NoSQL" },
      { id: "11-10", name: "Backup & Restore" }
    ]
  },
  {
    id: 12,
    title: "Authentication + Security",
    category: "Backend",
    topics: [
      { id: "12-1", name: "JWT (JSON Web Tokens)" },
      { id: "12-2", name: "Cookies & Sessions" },
      { id: "12-3", name: "Password Hashing (Bcrypt)" },
      { id: "12-4", name: "Authorization (RBAC)" },
      { id: "12-5", name: "CORS & Helmet" },
      { id: "12-6", name: "OAuth 2.0 (Intro)" },
      { id: "12-7", name: "Refresh Tokens" },
      { id: "12-8", name: "XSS & CSRF Protection" },
      { id: "12-9", name: "Rate Limiting" },
      { id: "12-10", name: "Input Sanitization" }
    ]
  },
  {
    id: 13,
    title: "Advanced Backend",
    category: "Backend",
    topics: [
      { id: "13-1", name: "Global Error Handling" },
      { id: "13-2", name: "Validation (Zod/Joi)" },
      { id: "13-3", name: "File Upload (Multer/Cloudinary)" },
      { id: "13-4", name: "Logging (Winston/Morgan)" },
      { id: "13-5", name: "API Security Best Practices" },
      { id: "13-6", name: "Caching (Redis Intro)" },
      { id: "13-7", name: "Background Jobs (BullMQ)" },
      { id: "13-8", name: "Webhooks" },
      { id: "13-9", name: "Streams & Buffers" },
      { id: "13-10", name: "Cluster Module" }
    ]
  },
  {
    id: 14,
    title: "API Design",
    category: "Backend",
    topics: [
      { id: "14-1", name: "REST API Design Patterns" },
      { id: "14-2", name: "HTTP Status Codes" },
      { id: "14-3", name: "Pagination (Cursor vs Offset)" },
      { id: "14-4", name: "Filtering & Sorting" },
      { id: "14-5", name: "API Versioning" },
      { id: "14-6", name: "Documentation (Swagger/Postman)" },
      { id: "14-7", name: "HATEOAS Concept" },
      { id: "14-8", name: "GraphQL Basics" },
      { id: "14-9", name: "gRPC Intro" },
      { id: "14-10", name: "API Testing Strategies" }
    ]
  },
  {
    id: 15,
    title: "DSA (Arrays, Hashing, Strings)",
    category: "DSA",
    topics: [
      { id: "15-1", name: "Time & Space Complexity" },
      { id: "15-2", name: "Array Basics & Operations" },
      { id: "15-3", name: "Hashing & HashMaps" },
      { id: "15-4", name: "String Manipulation" },
      { id: "15-5", name: "Two Pointers Technique" },
      { id: "15-6", name: "Sliding Window" },
      { id: "15-7", name: "Prefix Sum" },
      { id: "15-8", name: "Frequency Counter" },
      { id: "15-9", name: "Matrix Operations" },
      { id: "15-10", name: "Basic Math for DSA" }
    ]
  },
  {
    id: 16,
    title: "DSA (Recursion, Sorting, Searching)",
    category: "DSA",
    topics: [
      { id: "16-1", name: "Recursion Basics" },
      { id: "16-2", name: "Backtracking Intro" },
      { id: "16-3", name: "Binary Search" },
      { id: "16-4", name: "Bubble, Selection, Insertion Sort" },
      { id: "16-5", name: "Merge Sort" },
      { id: "16-6", name: "Quick Sort" },
      { id: "16-7", name: "Heap Sort" },
      { id: "16-8", name: "Linked List Basics" },
      { id: "16-9", name: "Stacks & Queues" },
      { id: "16-10", name: "Trees Basics (BST)" }
    ]
  },
  {
    id: 17,
    title: "System Design (Beginner)",
    category: "System Design",
    topics: [
      { id: "17-1", name: "Client-Server Architecture" },
      { id: "17-2", name: "Database Design (Normalization)" },
      { id: "17-3", name: "Caching Strategies" },
      { id: "17-4", name: "Load Balancing" },
      { id: "17-5", name: "Vertical vs Horizontal Scaling" },
      { id: "17-6", name: "CDN (Content Delivery Network)" },
      { id: "17-7", name: "DNS & Anycast" },
      { id: "17-8", name: "Microservices vs Monolith" },
      { id: "17-9", name: "Message Queues (Intro)" },
      { id: "17-10", name: "CAP Theorem" }
    ]
  },
  {
    id: 18,
    title: "DevOps (Basic)",
    category: "DevOps",
    topics: [
      { id: "18-1", name: "GitHub Workflows" },
      { id: "18-2", name: "Vercel & Render Deployment" },
      { id: "18-3", name: "Environment Variables Security" },
      { id: "18-4", name: "Docker Basics" },
      { id: "18-5", name: "CI/CD Pipelines" },
      { id: "18-6", name: "Linux Basics (Terminal)" },
      { id: "18-7", name: "SSH & Key Management" },
      { id: "18-8", name: "Nginx Basics" },
      { id: "18-9", name: "Monitoring (Intro)" },
      { id: "18-10", name: "Cloud Providers (AWS/GCP Intro)" }
    ]
  },
  {
    id: 19,
    title: "Testing (Important)",
    category: "Testing",
    topics: [
      { id: "19-1", name: "Unit Testing Basics" },
      { id: "19-2", name: "Jest Framework" },
      { id: "19-3", name: "React Testing Library" },
      { id: "19-4", name: "Integration Testing" },
      { id: "19-5", name: "API Testing (Postman/Insomnia)" },
      { id: "19-6", name: "E2E Testing (Cypress/Playwright)" },
      { id: "19-7", name: "Mocking & Spying" },
      { id: "19-8", name: "Test Driven Development (TDD)" },
      { id: "19-9", name: "Code Coverage" },
      { id: "19-10", name: "Continuous Testing" }
    ]
  },
  {
    id: 20,
    title: "Real-time + Advanced Tech",
    category: "Advanced",
    topics: [
      { id: "20-1", name: "WebSockets (Socket.io)" },
      { id: "20-2", name: "Server-Sent Events (SSE)" },
      { id: "20-3", name: "Push Notifications" },
      { id: "20-4", name: "Background Jobs & Workers" },
      { id: "20-5", name: "WebRTC Intro" },
      { id: "20-6", name: "GraphQL Advanced" },
      { id: "20-7", name: "Next.js Basics" },
      { id: "20-8", name: "SSR vs SSG vs ISR" },
      { id: "20-9", name: "Edge Functions" },
      { id: "20-10", name: "PWA (Progressive Web Apps)" }
    ]
  },
  {
    id: 21,
    title: "Projects (Real Engineer)",
    category: "Projects",
    topics: [
      { id: "21-1", name: "Full Stack App (Auth + Dashboard)" },
      { id: "21-2", name: "API Project (Public API)" },
      { id: "21-3", name: "Real-time Chat App" },
      { id: "21-4", name: "E-commerce Backend" },
      { id: "21-5", name: "Portfolio Website" },
      { id: "21-6", name: "Task Management System" },
      { id: "21-7", name: "Social Media Clone (Basic)" },
      { id: "21-8", name: "Blog Engine" },
      { id: "21-9", name: "Weather App (API Integration)" },
      { id: "21-10", name: "CLI Tool Development" }
    ]
  },
  {
    id: 22,
    title: "TypeScript",
    category: "JavaScript",
    topics: [
      { id: "22-1", name: "TS Basics (Types, Interfaces)" },
      { id: "22-2", name: "Generics" },
      { id: "22-3", name: "Enums & Unions" },
      { id: "22-4", name: "Type Guards" },
      { id: "22-5", name: "Utility Types" },
      { id: "22-6", name: "TS with React" },
      { id: "22-7", name: "TS with Express" },
      { id: "22-8", name: "Decorators" },
      { id: "22-9", name: "Configuration (tsconfig)" },
      { id: "22-10", name: "Advanced Patterns" }
    ]
  },
  {
    id: 23,
    title: "State Management",
    category: "Frontend",
    topics: [
      { id: "23-1", name: "Redux Toolkit Deep Dive" },
      { id: "23-2", name: "Zustand Basics" },
      { id: "23-3", name: "Recoil/Jotai Intro" },
      { id: "23-4", name: "Global vs Local State" },
      { id: "23-5", name: "Server State (React Query)" },
      { id: "23-6", name: "Form State (React Hook Form)" },
      { id: "23-7", name: "Immutability Patterns" },
      { id: "23-8", name: "Selectors & Normalization" },
      { id: "23-9", name: "Middleware in Redux" },
      { id: "23-10", name: "Best Practices" }
    ]
  },
  {
    id: 24,
    title: "SQL Databases (PostgreSQL)",
    category: "Database",
    topics: [
      { id: "24-1", name: "SQL Basics (SELECT, JOIN)" },
      { id: "24-2", name: "PostgreSQL Setup" },
      { id: "24-3", name: "Prisma ORM" },
      { id: "24-4", name: "Migrations & Seeding" },
      { id: "24-5", name: "Complex Queries" },
      { id: "24-6", name: "Stored Procedures" },
      { id: "24-7", name: "Views & Triggers" },
      { id: "24-8", name: "Performance Tuning" },
      { id: "24-9", name: "ACID Properties" },
      { id: "24-10", name: "Backup Strategies" }
    ]
  },
  {
    id: 25,
    title: "Cloud & Serverless",
    category: "DevOps",
    topics: [
      { id: "25-1", name: "AWS Lambda / GCP Functions" },
      { id: "25-2", name: "Serverless Framework" },
      { id: "25-3", name: "S3 / Cloud Storage" },
      { id: "25-4", name: "IAM Roles & Security" },
      { id: "25-5", name: "API Gateway" },
      { id: "25-6", name: "DynamoDB / NoSQL Cloud" },
      { id: "25-7", name: "Cloud Monitoring" },
      { id: "25-8", name: "Edge Computing" },
      { id: "25-9", name: "Cold Starts Optimization" },
      { id: "25-10", name: "Cost Management" }
    ]
  },
  {
    id: 26,
    title: "Microservices & Distributed Systems",
    category: "System Design",
    topics: [
      { id: "26-1", name: "Service Discovery" },
      { id: "26-2", name: "API Gateway Patterns" },
      { id: "26-3", name: "Event Driven Architecture" },
      { id: "26-4", name: "Kafka / RabbitMQ" },
      { id: "26-5", name: "Distributed Tracing" },
      { id: "26-6", name: "Circuit Breaker Pattern" },
      { id: "26-7", name: "Saga Pattern" },
      { id: "26-8", name: "Database per Service" },
      { id: "26-9", name: "Container Orchestration (K8s Intro)" },
      { id: "26-10", name: "Scalability Patterns" }
    ]
  },
  {
    id: 27,
    title: "Performance & Security Audit",
    category: "Advanced",
    topics: [
      { id: "27-1", name: "Lighthouse Audit" },
      { id: "27-2", name: "Web Vitals Optimization" },
      { id: "27-3", name: "Penetration Testing Basics" },
      { id: "27-4", name: "Security Headers" },
      { id: "27-5", name: "Bundle Analysis" },
      { id: "27-6", name: "Memory Leak Detection" },
      { id: "27-7", name: "SQL Injection Prevention" },
      { id: "27-8", name: "Dependency Audit" },
      { id: "27-9", name: "SSL/TLS Configuration" },
      { id: "27-10", name: "Compliance (GDPR/SOC2 Intro)" }
    ]
  },
  {
    id: 28,
    title: "English + Interview Prep",
    category: "Soft Skills",
    topics: [
      { id: "28-1", name: "Spoken English Fluency" },
      { id: "28-2", name: "HR Questions (Common)" },
      { id: "28-3", name: "Project Explanation (STAR)" },
      { id: "28-4", name: "Confidence Building" },
      { id: "28-5", name: "Resume Building" },
      { id: "28-6", name: "LinkedIn Optimization" },
      { id: "28-7", name: "Salary Negotiation" },
      { id: "28-8", name: "Mock Interviews" },
      { id: "28-9", name: "Body Language" },
      { id: "28-10", name: "Follow-up Etiquette" }
    ]
  },
  {
    id: 29,
    title: "Engineer Mindset & Soft Skills",
    category: "Soft Skills",
    topics: [
      { id: "29-1", name: "Problem Solving Frameworks" },
      { id: "29-2", name: "Debugging Techniques" },
      { id: "29-3", name: "System Thinking" },
      { id: "29-4", name: "Learning How to Learn" },
      { id: "29-5", name: "Time Management" },
      { id: "29-6", name: "Team Collaboration" },
      { id: "29-7", name: "Technical Writing" },
      { id: "29-8", name: "Mentorship & Leadership" },
      { id: "29-9", name: "Open Source Mindset" },
      { id: "29-10", name: "Career Planning" }
    ]
  },
  {
    id: 30,
    title: "Final Review & Readiness",
    category: "Final",
    topics: [
      { id: "30-1", name: "Full Stack Review" },
      { id: "30-2", name: "DSA Final Practice" },
      { id: "30-3", name: "System Design Review" },
      { id: "30-4", name: "Behavioral Interview Prep" },
      { id: "30-5", name: "Portfolio Final Polish" },
      { id: "30-6", name: "Mock Technical Interview" },
      { id: "30-7", name: "Mock HR Interview" },
      { id: "30-8", name: "Job Search Strategy" },
      { id: "30-9", name: "Networking Tips" },
      { id: "30-10", name: "Final Readiness Assessment" }
    ]
  }
];
