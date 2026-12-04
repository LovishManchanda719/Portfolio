import { Project, Experience, Education, Achievement, SkillCategory, Extracurricular } from './types';
import tripNestImg from './assets/tripnest-banner.png';
import shivBandImg from './assets/shiv-band-banner.png';
import wellsFargoLogo from './assets/wells-fargo-logo.png';
import zapticsLogo from './assets/zaptics-logo.png';
import krayonsLogo from './assets/krayons-logo.png';

export const PERSONAL_INFO = {
  name: "Lovish Manchanda",
  title: "Software Developer & CS Student",
  email: "lovishmanchanda480@gmail.com",
  phone: "(+91) 8750703059",
  location: "New Delhi, India",
  github: "https://github.com/LovishManchanda719",
  linkedin: "https://linkedin.com/in/lovish45",
  leetcode: "https://leetcode.com/u/Lovish480/",
  codeforces: "https://codeforces.com/profile/lovishmanchanda719"
};

export const EDUCATION: Education[] = [
  {
    institution: "Delhi Technological University (DTU)",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    duration: "Expected May 2027",
    grade: "CGPA: 8.51",
    location: "Delhi, India"
  },
  {
    institution: "Sneh International School",
    degree: "Class XII - CBSE Board",
    duration: "2021 – 2023",
    grade: "Percentage: 95%",
    location: "Preet Vihar, Delhi"
  },
  {
    institution: "Sneh International School",
    degree: "Class X - CBSE Board",
    duration: "2019 – 2021",
    grade: "Percentage: 95%",
    location: "Preet Vihar, Delhi"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Technology Program Intern",
    company: "Wells Fargo",
    logo: { src: wellsFargoLogo },
    location: "Bangalore, India",
    duration: "May 2026 – July 2026",
    points: [
      "Built a Python automation pipeline using Playwright and PyWinAuto for Vena-to-Axiom data processing.",
      "Automated Excel validation and migration, reducing processing time from 90+ minutes to under 20 minutes.",
      "Enabled parallel report processing, increasing workflow throughput by 4.5× and eliminating manual effort."
    ]
  },
  {
    role: "Software Developer Intern",
    company: "Zaptics",
    logo: { src: zapticsLogo, variant: 'symbol' },
    location: "Noida, Delhi",
    duration: "Jan 2026 – April 2026",
    points: [
      "Developed a React + Python car infotainment system with media, navigation, and system control modules.",
      "Deployed on Raspberry Pi and migrated to Toradex boards, improving stability and performance by 35%.",
      "Optimized API-hardware integration, reducing overall system response time by 40%."
    ]
  },
  {
    role: "Full Stack Developer Intern",
    company: "Krayons",
    logo: { src: krayonsLogo, variant: 'padded' },
    location: "NSP, Delhi",
    duration: "July 2025 – Aug 2025",
    points: [
      "Built responsive interfaces using Next.js and Tailwind CSS, improving page speed by 50%.",
      "Integrated REST APIs with MongoDB, reducing data latency by 40%.",
      "Refactored codebase and improved dev handover docs, cutting onboarding time by 30%."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "TripNest",
    image: tripNestImg,
    description: [
      "Engineered a scalable hotel booking app that handled 100+ test bookings.",
      "Implemented authentication and a dashboard, reducing navigation time by 60%."
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "Render"],
    date: "July 2025 – Aug 2025",
    liveLink: "https://trip-nest-snowy.vercel.app/",
    repoLink: "https://github.com/LovishManchanda719/Wanderlust"
  },
  {
    title: "Shiv Band",
    image: shivBandImg,
    description: [
      "Developed an event-booking platform that boosted client visibility by 80%.",
      "Optimized images and routing, cutting mobile load time by 50%."
    ],
    techStack: ["Next.js", "Tailwind CSS", "Vercel"],
    date: "Ongoing",
    liveLink: "https://shiv-band.vercel.app/",
    repoLink: "https://github.com/LovishManchanda719/ShivBand"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Languages",
    items: ["C++", "C", "Python", "JavaScript"]
  },
  {
    category: "Web Technologies",
    items: ["React.js", "Next.js", "Node.js", "Express.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "REST APIs"]
  },
  {
    category: "Databases & Tools",
    items: ["MongoDB", "MySQL", "Git", "GitHub", "Vercel", "Render"]
  },
  {
    category: "CS Fundamentals",
    items: ["Data Structures & Algorithms", "OOP", "Operating Systems", "DBMS", "Computer Networks", "SQL", "Data Processing", "API Integration", "Automation"]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "400+ problems solved",
    platform: "LeetCode",
    description: "Solved 400+ problems across arrays, strings, recursion, and dynamic programming.",
    link: "https://leetcode.com/u/Lovish480/"
  },
  {
    title: "Competitive Programmer",
    platform: "Codeforces",
    description: "Reached a peak rating of 942. Consistent participation in algorithmic contests.",
    link: "https://codeforces.com/profile/lovishmanchanda719"
  }
];

export const EXTRACURRICULAR: Extracurricular[] = [
  {
    organization: "IEEE DTU",
    role: "Content Executive",
    description: "Curated and edited 10+ technical articles and announcements; improved outreach clarity."
  },
  {
    organization: "Google Developer Group DTU",
    role: "Web Developer",
    description: "Collaborated on building and maintaining internal club platforms using Next.js, Tailwind CSS, and Firebase."
  },
  {
    organization: "GDG DTU",
    role: "Competitive Programming Member",
    description: "Participated in weekly problem-solving sessions and internal contests to improve logical reasoning."
  }
];
