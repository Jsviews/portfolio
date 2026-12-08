export interface Link {
  label: string;
  href: string;
}
export interface Project {
  name: string;
  summary: string;
  status?: string;
  stack: string[];
  points: string[];
  links: Link[];
}
export interface Job {
  role: string;
  org: string;
  period: string;
  points: string[];
}
export interface Layer {
  title: string;
  caption: string;
  detail: string;
}

export const profile = {
  name: "Voeun Samnang",
  headline: "Frontend Developer for healthcare platforms",
  intro:
    "I design the frontend structure behind healthcare products: reusable component libraries, multi-role back-offices and REST integrations shared by web and mobile. I also keep Windows Server and network environments running, so I understand the systems my software lives on.",
  email: "alterfha404@gmail.com",
  phone: "+855 86 242 322",
  gitlab: "https://gitlab.com/samnangakahead",
  location: "Phnom Penh, Cambodia",
  facts: [
    "3+ years in frontend",
    "Phnom Penh, Cambodia",
    "Vue 3, TypeScript, Tailwind CSS",
  ],
  roles: [
    "Frontend Developer",
    "Vue 3 · TypeScript · Tailwind",
    "Healthcare platforms",
    "Windows Server & networks",
  ],
};

export const strengths = [
  {
    title: "Frontend architecture",
    text: "I organise Vue 3 and TypeScript projects into base components, feature modules and service layers, so teams can add features without rewriting what exists.",
  },
  {
    title: "Healthcare products",
    text: "I delivered a complete back-office and web app for operational staff, doctors and hospital administrators on a live platform.",
  },
  {
    title: "Systems awareness",
    text: "I administer Windows Server, Active Directory, DHCP and company networks, and I am learning Go and Laravel to work across the full backend.",
  },
];

export const layers: Layer[] = [
  {
    title: "Feature modules",
    caption: "Back-office, web app, landing page",
    detail:
      "Each product surface is its own module: the multi-role back-office, the web application and the landing page. They share the layers below instead of duplicating them.",
  },
  {
    title: "Shared UI library",
    caption: "HeadlessUI and Tailwind CSS",
    detail:
      "A reusable base component library built with HeadlessUI and Tailwind CSS. Every module uses the same buttons, forms and layouts, so the products look and behave consistently.",
  },
  {
    title: "API service layer",
    caption: "REST services, shared with mobile",
    detail:
      "REST services that supply structured data. The same API integration serves the web products and the MeetDoctor mobile app on Google Play.",
  },
];

export const projects: Project[] = [
  {
    name: "MeetDoctor",
    summary:
      "Online platform for one-stop healthcare, including online consultation",
    stack: ["Vue 3", "TypeScript", "HeadlessUI", "Tailwind CSS", "REST APIs"],
    points: [
      "Modular Vue 3 and TypeScript structure that separates base UI components, feature modules and API service layers.",
      "Shared component library reused across the back-office, web app and landing page.",
      "Multi-role back-office for operational staff, doctors and hospital administrators.",
      "REST API integration shared with the MeetDoctor mobile app.",
    ],
    links: [
      { label: "Visit meetdoctor.co", href: "https://meetdoctor.co" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ig.meet_doctor",
      },
    ],
  },
  {
    name: "Clinic Appointment & Records System",
    summary: "Appointments, doctor schedules and patient records",
    status: "In progress",
    stack: ["Go", "Laravel", "Vue 3", "TypeScript", "Docker"],
    points: [
      "Go REST API for patients, doctor schedules and appointments, with JWT authentication and role-based access.",
      "Laravel admin back-office for clinic staff.",
      "Vue 3 and TypeScript frontend for patients and doctors.",
      "Containerised with Docker Compose.",
    ],
    links: [
      { label: "Follow on GitLab", href: "https://gitlab.com/samnangakahead" },
    ],
  },
];

export const jobs: Job[] = [
  {
    role: "System & IT Support Specialist",
    org: "CTG Network",
    period: "2025 – Present",
    points: [
      "Configure and maintain Windows Server, Active Directory and Group Policy environments.",
      "Manage IP allocation (DHCP, static IPs, reservations) and keep records current to prevent conflicts.",
      "Administer the company intranet: user accounts, access permissions and network connectivity.",
      "Maintain monitoring tools, network printers, IP fingerprint devices and cabling, and support users on Telegram, WeChat and WhatsApp.",
    ],
  },
  {
    role: "Frontend Developer",
    org: "IG International Group · MeetDoctor",
    period: "2022 – 2025",
    points: [
      "Architected the frontend project structure and built a reusable base UI component library with Vue 3, TypeScript, HeadlessUI and Tailwind CSS.",
      "Delivered the complete back-office system and web application used by operational staff, doctors and hospital administrators.",
      "Integrated REST API services that supply structured data to the MeetDoctor mobile app on Google Play.",
      "Built and maintained the MeetDoctor landing page.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    org: "Amatak Technology",
    period: "3 months",
    points: [
      "Developed and tested cross-platform mobile app components with React Native.",
    ],
  },
];

export const skills: Record<string, string[]> = {
  Frontend: [
    "Vue 3",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "HeadlessUI",
    "React",
    "React Native",
  ],
  Backend: ["REST APIs", "Go", "Laravel", "Node.js", "NestJS"],
  Tools: ["Git", "GitLab", "Docker", "Linux CLI"],
  "Systems & network": [
    "Windows Server",
    "Active Directory",
    "Group Policy",
    "DHCP",
    "IP monitoring",
  ],
  Languages: ["Khmer, native", "English, limited working"],
  Education: [
    "B.S. Computer Science, Royal University of Phnom Penh, 2018 – 2024",
  ],
};
