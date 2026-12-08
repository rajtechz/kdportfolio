import type { ProjectItem } from "@/types";

export const projectsData: ProjectItem[] = [
  {
    slug: "khush-pehno",
    title: "Khush Pehno",
    category: "E-Commerce Mobile Application",
    featured: true,
    platformLabel: "Android & iOS",
    shortDescription:
      "A fashion and lifestyle e-commerce application with product browsing, search, filters, wishlist, shopping cart, and checkout.",
    fullDescription:
      "Khush Pehno is a cross-platform fashion and lifestyle e-commerce mobile application built for Android and iOS. Designed to deliver a smooth shopping journey from product discovery to order tracking, it combines responsive UI components, Razorpay payment processing, deep linking, and production monitoring.",
    techStack: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Firebase",
      "REST APIs",
      "Razorpay",
      "AppsFlyer",
    ],
    features: [
      "Product listing and search",
      "Product filters",
      "Wishlist",
      "Shopping cart",
      "Checkout",
      "Razorpay payment integration",
      "Push notifications",
      "Deep linking",
      "Order tracking",
      "User profile management",
      "Firebase Analytics",
      "Crashlytics",
      "AppsFlyer integration",
    ],
    architectureHighlights: [
      "Scalable state management with Redux Toolkit for cart, wishlist, and user session flows",
      "FlatList optimization and component memoization for smooth catalog scrolling",
      "Android and iOS build configuration, signing, and production release management",
      "End-to-end attribution and stability tracking with AppsFlyer, Firebase Analytics, and Crashlytics",
    ],
    projectUrl: process.env.NEXT_PUBLIC_PROJECT_KHUSH_PEHNO_URL,
  },
  {
    slug: "learning-saint",
    title: "Learning Saint",
    category: "EdTech Mobile Application",
    featured: true,
    platformLabel: "Android & iOS",
    shortDescription:
      "An educational mobile application with course browsing, learning materials, notes, and certificate functionalities.",
    fullDescription:
      "Learning Saint is an educational mobile application enabling learners to browse courses, access structured learning materials and study notes, and manage completion certificates. Built with React Native and Firebase for reliable cross-platform delivery and stability monitoring.",
    techStack: [
      "React Native",
      "JavaScript",
      "Firebase",
      "REST APIs",
      "Google AdMob",
    ],
    features: [
      "Course browsing",
      "Learning materials",
      "Notes",
      "Certificates",
      "Firebase Crashlytics",
      "Google AdMob integration",
    ],
    architectureHighlights: [
      "Modular course and study-material screens backed by REST API integrations",
      "Firebase Crashlytics integration for proactive crash diagnostics and monitoring",
      "Google AdMob integration for in-app monetization",
    ],
    projectUrl: process.env.NEXT_PUBLIC_PROJECT_LEARNING_SAINT_URL,
  },
  {
    slug: "vibgyor",
    title: "Vibgyor",
    category: "Social and Dating Application",
    featured: true,
    platformLabel: "Android & iOS",
    shortDescription:
      "A cross-platform social and dating application with interactive user flows, third-party SDKs, and iOS/Android build management.",
    fullDescription:
      "Vibgyor is a cross-platform social and dating mobile application engineered with React Native and TypeScript. Focused on interactive user experiences, reliable REST API communication, third-party SDK integrations, and native build and dependency management across iOS and Android.",
    techStack: ["React Native", "TypeScript", "REST APIs", "AppsFlyer"],
    features: [
      "Mobile application feature development",
      "User interactions",
      "REST API integration",
      "Third-party SDK integration",
      "Android and iOS development",
      "Build configuration",
      "Dependency management",
      "Debugging",
    ],
    architectureHighlights: [
      "Strongly typed TypeScript modules for interactive social workflows",
      "AppsFlyer SDK integration for mobile attribution",
      "Native iOS and Android build configuration, dependency resolution, and debugging",
    ],
    projectUrl: process.env.NEXT_PUBLIC_PROJECT_VIBGYOR_URL,
  },
  {
    slug: "ai-knowledge-assistant",
    title: "AI Knowledge Assistant",
    category: "Personal Learning Project",
    isPersonalLearning: true,
    featured: false,
    platformLabel: "Python & GenAI",
    shortDescription:
      "A document-based question-answering learning project using Retrieval-Augmented Generation (RAG).",
    fullDescription:
      "AI Knowledge Assistant is a personal learning project built to explore Retrieval-Augmented Generation (RAG) and agentic AI workflows. It demonstrates document ingestion, chunking, vector embeddings in ChromaDB, semantic search, and LLM-powered question answering via FastAPI, LangChain, and LangGraph.",
    techStack: [
      "Python",
      "LangChain",
      "OpenAI API",
      "ChromaDB",
      "FastAPI",
      "LangGraph",
    ],
    features: [
      "Document ingestion",
      "Document chunking",
      "Vector embeddings",
      "Semantic search",
      "Retrieval-Augmented Generation",
      "LLM API integration",
      "Prompt engineering",
      "AI agents and agentic workflows",
    ],
    architectureHighlights: [
      "Personal learning project exploring Python backend services with FastAPI",
      "Vector storage and semantic retrieval pipeline using ChromaDB",
      "Experimentation with LangChain and LangGraph for multi-step agentic workflows",
    ],
    projectUrl: process.env.NEXT_PUBLIC_PROJECT_AI_ASSISTANT_URL,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
