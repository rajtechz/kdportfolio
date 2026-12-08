import type { ProfileData } from "@/types";

export const profileData: ProfileData = {
  name: "Sonu Bharati",
  title: "Frontend / Full Stack Developer",
  availability: "Open to Opportunities",
  location: "Uttar Pradesh, India",
  resumePath: "/resume/sonu-bharati-resume.pdf",
  resumeFileName: "sonu-bharati-resume.pdf",
  portraitPath: "/images/sonu-bharati.webp",
  social: {
    email: "sb17081999@gmail.com",
    phone: "+91 9170412775",
    github: process.env.NEXT_PUBLIC_GITHUB_URL || undefined,
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || undefined,
  },
  hero: {
    badge: "FRONTEND / FULL STACK DEVELOPER",
    heading: "Building Scalable Web & Mobile Experiences.",
    subheading:
      "I'm Sonu Bharati, a Frontend and Full Stack Developer experienced in building responsive web applications and cross-platform mobile apps with React.js, React Native, and the MERN stack.",
    supportingText:
      "Focused on clean component architecture, REST API integrations, performance optimization, and seamless user experiences across food ordering, e-commerce, social, and EdTech platforms.",
    techBadges: [
      "React.js",
      "React Native",
      "TypeScript",
      "Node.js",
      "MongoDB",
    ],
  },
  stats: [
    {
      value: "5+",
      label: "Production Projects",
      detail: "Web & cross-platform mobile",
    },
    {
      value: "MERN + RN",
      label: "Core Stack",
      detail: "React, React Native, Node.js",
    },
    {
      value: "Web & Mobile",
      label: "Platforms",
      detail: "Responsive Web, Android & iOS",
    },
    {
      value: "B.Tech CSE",
      label: "Education",
      detail: "SIT (AKTU), 2022 – 2026",
    },
  ],
  about: {
    headline: "Crafting Scalable Web & Mobile Applications.",
    summaryParagraphs: [
      "Results-driven Frontend and Full Stack Developer experienced in developing responsive web applications and cross-platform mobile applications using React.js and React Native. Strong expertise in JavaScript, TypeScript, MERN stack, REST API integration, reusable component architecture, and responsive UI development.",
      "Experienced in building applications across food ordering, e-commerce, social networking, dating, and event management domains. Passionate about delivering scalable solutions, optimizing application performance, and creating seamless user experiences.",
    ],
    technicalInterests: [
      "Responsive web engineering with React.js, Tailwind CSS, Material UI, and Bootstrap",
      "Cross-platform mobile app development with React Native, Xcode, and Android Studio",
      "Full-stack REST API integration with Node.js, Express.js, and MongoDB",
      "Reusable component architecture, Redux state management, and performance optimization",
    ],
    developmentPhilosophy: [
      "Design reusable, modular UI components with consistent responsive layouts.",
      "Integrate frontend interfaces cleanly with Node.js and Express.js REST APIs.",
      "Optimize application performance and debug issues proactively across web and mobile.",
      "Collaborate closely with backend engineers and UI/UX teams to ship reliable features.",
    ],
    teamValue: [
      "End-to-end ownership across both responsive web apps and React Native mobile apps",
      "Hands-on experience across food ordering, e-commerce, event booking, dating, and EdTech domains",
      "Comfortable with CI/CD workflows, Git/GitHub, Xcode, and Android Studio",
    ],
    careerFocus:
      "Focused on Frontend and Full Stack engineering roles building high-impact web and cross-platform mobile products with React.js, React Native, TypeScript, and Node.js.",
  },
  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      branch: "Computer Science and Engineering",
      duration: "2022 – 2026",
      institution: "SIT (AKTU)",
      location: "Meerut, Uttar Pradesh, India",
    },
    {
      degree: "Diploma",
      branch: "Computer Science and Engineering",
      duration: "July 2019 – July 2021",
      institution: "Chhatrapati Sahu Ji Maharaj Govt Polytechnic",
      location: "Ambedkar Nagar, Uttar Pradesh, India",
    },
    {
      degree: "Higher Secondary (12th Grade)",
      branch: "Science / Intermediate",
      duration: "July 2015 – July 2017",
      institution: "Mahatma Gandhi Inter College",
      location: "Gorakhpur, Uttar Pradesh, India",
      score: "76%",
    },
  ],
};
