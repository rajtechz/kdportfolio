import type { ProjectItem } from "@/types";

export const projectsData: ProjectItem[] = [
  {
    slug: "meal-ji",
    title: "Meal Ji",
    category: "Food Ordering App & Website",
    featured: true,
    platformLabel: "Website & Google Play",
    shortDescription:
      "A food ordering and meal management platform with a responsive website and cross-platform mobile application built with React.js, React Native, and Node.js.",
    fullDescription:
      "Meal Ji is a full-stack food ordering and meal management platform spanning a responsive web application and a cross-platform mobile app. Built with React.js, React Native, and Node.js, it delivers seamless meal plan browsing, online payments, and real-time order tracking.",
    techStack: ["React.js", "React Native", "Node.js", "REST APIs"],
    features: [
      "Food ordering workflows",
      "Meal plans management",
      "User interactions",
      "Online payment integration",
      "Order tracking functionality",
      "Backend API integration",
    ],
    architectureHighlights: [
      "Unified food ordering experience across responsive web and cross-platform mobile apps",
      "Reusable UI components for menus, meal plans, and checkout flows",
      "REST API integration with Node.js backend for orders and tracking",
    ],
    projectUrl: process.env.NEXT_PUBLIC_PROJECT_MEAL_JI_URL,
  },
  {
    slug: "khushpehno",
    title: "Khushpehno",
    category: "E-commerce App & Website",
    featured: true,
    platformLabel: "Web & Mobile",
    shortDescription:
      "A cross-platform e-commerce platform with a responsive website and mobile application, focusing on reusable UI components and seamless navigation.",
    fullDescription:
      "Khushpehno is a cross-platform e-commerce solution comprising a responsive web storefront and mobile application. Engineered with React.js, React Native, and Node.js to provide intuitive product discovery, wishlist management, checkout, and order tracking.",
    techStack: ["React.js", "React Native", "Node.js", "REST APIs"],
    features: [
      "Product browsing",
      "Wishlist management",
      "Shopping cart & checkout",
      "Order tracking",
      "Reusable UI components",
      "Backend API integrations",
    ],
    architectureHighlights: [
      "Consistent shopping experience across web and mobile platforms",
      "Modular, reusable UI component library for product cards and navigation",
      "Reliable checkout and order tracking backed by Node.js REST APIs",
    ],
    projectUrl: process.env.NEXT_PUBLIC_PROJECT_KHUSHPEHNO_URL,
  },
  {
    slug: "scenezone",
    title: "SceneZone",
    category: "Event Artist Booking Platform",
    featured: true,
    platformLabel: "Website",
    shortDescription:
      "An event management and artist booking platform with role-based access for artists, hosts, and users.",
    fullDescription:
      "SceneZone is an event management and artist booking platform featuring dedicated role-based workflows for artists, hosts, and users. Built with responsive React.js web interfaces, mobile application features in React Native, and Node.js backend APIs.",
    techStack: ["React.js", "React Native", "Node.js", "REST APIs"],
    features: [
      "Role-based access for artists, hosts, and users",
      "Event management workflows",
      "Artist booking flows",
      "Responsive web interfaces",
      "Mobile application features",
      "Node.js backend API integration",
    ],
    architectureHighlights: [
      "Multi-role UI architecture tailored for artists, hosts, and attendees",
      "Responsive web layouts paired with React Native mobile features",
      "Seamless REST API integration with Node.js backend services",
    ],
    projectUrl: process.env.NEXT_PUBLIC_PROJECT_SCENEZONE_URL,
  },
  {
    slug: "vibgyor",
    title: "Vibgyor",
    category: "Dating & Social Networking App",
    featured: true,
    platformLabel: "Website & Google Play",
    shortDescription:
      "A dating and social networking application designed to provide an inclusive platform for connecting and interacting with people.",
    fullDescription:
      "Vibgyor is a dating and social networking mobile application built with React Native and Node.js. It delivers inclusive community and matching experiences with user profiles, social feeds, stories, real-time chat, and privacy-focused interactions.",
    techStack: ["React Native", "Node.js", "REST APIs"],
    features: [
      "User profiles",
      "Matching workflows",
      "Social feeds",
      "Stories",
      "Chat functionality",
      "Privacy-focused user interactions",
    ],
    architectureHighlights: [
      "Interactive social screens and smooth navigation flows in React Native",
      "Privacy-focused user controls for profiles, matching, and messaging",
      "Node.js backend API integration for feeds, stories, and chat",
    ],
    projectUrl: process.env.NEXT_PUBLIC_PROJECT_VIBGYOR_URL,
  },
  {
    slug: "learning-saint",
    title: "Learning Saint",
    category: "EdTech Mobile Application",
    featured: true,
    platformLabel: "Mobile App",
    shortDescription:
      "An e-learning and exam preparation mobile application featuring video lectures, structured courses, and student dashboards.",
    fullDescription:
      "Learning Saint is an e-learning and exam preparation mobile application built with React Native. It enables students to watch video lectures, navigate structured courses, and track progress through dedicated student dashboards backed by REST APIs.",
    techStack: ["React Native", "REST APIs"],
    features: [
      "Video lectures",
      "Structured courses",
      "Student dashboards",
      "Exam preparation workflows",
      "Backend API integration",
    ],
    architectureHighlights: [
      "Clean, distraction-free mobile learning interface in React Native",
      "Structured course navigation and student dashboard views",
      "REST API integration for course content and progress data",
    ],
    projectUrl: process.env.NEXT_PUBLIC_PROJECT_LEARNING_SAINT_URL,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
