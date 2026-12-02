// ============================================================
//  EDIT THIS FILE to replace all placeholder content with yours.
//  Everything shown on the portfolio comes from the lists below.
// ============================================================
import cyberImage from './img/cyber.jpeg';
import Medi from './img/medi.jpeg';
import Aura from './img/engine.jpeg';
import i1 from './img/c1.jpeg';
import i2 from './img/c2.jpeg';
import i3 from './img/c3.jpeg';
import i4 from './img/c4.jpeg';
import i5 from './img/c5.jpeg';
import i6 from './img/c7.jpeg';
export const profile = {
  name: 'Preethika R',
  role: 'Full-Stack Developer',
  tagline: 'Passionate about technology, driven by curiosity, and focused on building solutions that make a difference. Always learning, always building, always improving.',
  // Short paragraph shown in the About section
  about: [
    "I'm a passionate Information Technology student and aspiring Full Stack Developer who enjoys turning ideas into interactive and useful web applications.", 
    "I have a foundation in HTML, CSS, JavaScript, and Java, and I'm continuously expanding my knowledge of modern web technologies. I enjoy exploring new technologies, solving programming problems, and building projects that improve my development skills.",
    "I'm focused on growing as a developer, strengthening my problem-solving abilities, and creating impactful digital experiences through continuous learning and hands-on practice.",],
  email: 'preethikavec28@gmail.com',
  location: 'City, Country',
  github: 'https://github.com/Preethika-rj',
  linkedin: 'https://www.linkedin.com/in/preethikarjb/',
  // Where your resume PDF lives in the /public folder, e.g. "/resume.pdf"
  resumeUrl: 'https://drive.google.com/file/d/1TUJHYebL_syRtfuM5s_af_HPPtqc3Ydp/view?usp=sharing',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

// Skills grouped by category. Add or remove categories freely.
export const skillCategories = [
  {
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Tailwind CSS', 'HTML & CSS', 'Vite'],
  },
  {
    title: 'Backend & Databases',
    skills: ['Node.js', 'Express', 'PostgreSQL','MongoDB', 'REST APIs'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Git & GitHub', 'Nmap', 'VScode', 'Figma'],
  },
]

// Each project is one card in the Projects grid.
//
// HOW TO ADD A PROJECT SCREENSHOT:
//   1. Drop your image file into the /public folder (create one named
//      "project-images" if you like), e.g. /public/project-images/my-app.png
//   2. Set this project's "image" field to "/project-images/my-app.png"
//
// If "image" is left as null, a clean styled placeholder is shown instead —
// so nothing looks broken while your site is still using placeholder data.
//
// "featured" adds a small highlight badge to a project (optional).
// Set "demo: null" if there is no live link yet.
export const projects = [
  {
    name: 'CyberRisk Analysis',
    category: 'Developer Tool',
    image: cyberImage,
    description:
  'An AI-powered Cyber Risk Analysis and Threat Intelligence platform that helps identify security vulnerabilities, assess cyber threats, and prioritize risks. It combines vulnerability analysis and threat intelligence to provide actionable insights for improving an organization’s security posture.',

fullDescription:
  'Developed as part of the Infosys Springboard internship, this project focuses on cyber risk assessment and threat intelligence. The platform analyzes security vulnerabilities using CVE information and CVSS severity scores, helping users understand potential threats and prioritize security risks. It also integrates AI-generated summaries to simplify complex threat information and support faster risk analysis. The project provided hands-on experience with cybersecurity concepts, vulnerability assessment, threat intelligence, and AI-assisted analysis.',

features: [
  'Vulnerability assessment and analysis using CVE (Common Vulnerabilities and Exposures) information.',
  'Risk prioritization using CVSS (Common Vulnerability Scoring System) severity scores.',
  'AI-generated threat intelligence summaries to simplify complex security information.',
  'Identification and analysis of potential cyber threats and security risks.',
  'Helps users understand vulnerabilities and make informed security decisions.',
],

tech: ['Python', 'Generative AI', 'Cybersecurity', 'CVE', 'CVSS', 'Threat Intelligence'],
    github: 'https://github.com/Preethika-rj/Cyber_risk_analysis_preethika',
    demo: null,
    featured: true,
  },
  {
    name: 'MediPulse AI',
    category: 'Web App',
    image: Medi,
    description:
  'MediPulse AI is an intelligent emergency hospital recommendation system designed to help users find suitable hospitals during medical emergencies. It considers the emergency type, distance, hospital facilities, and route information to recommend the most appropriate hospital.',

fullDescription:
  'MediPulse AI is designed to support faster decision-making during medical emergencies by helping users identify nearby and suitable hospitals. The system uses location-based hospital data and emergency-specific requirements to evaluate hospitals based on distance and available facilities. It integrates map visualization and route information to help users navigate towards the recommended hospital. The project was developed as part of Smart India Hackathon preparation, combining web development, location-based services, and intelligent hospital recommendation logic to address a real-world healthcare problem.',

features: [
  'Emergency-based hospital recommendations for different medical situations.',
  'Location-based hospital search using geographic data.',
  'Hospital ranking based on distance and emergency-specific facilities.',
  'Interactive map visualization displaying hospitals and routes.',
  'Route assistance to help users reach the recommended hospital.',
  'Designed to support faster hospital selection during emergencies.',
],

tech: ['React', 'TypeScript', 'FastAPI', 'Python', 'Leaflet', 'OpenStreetMap'],
    github: 'https://github.com/Preethika-rj/MediPulse-AI-an-Intelligent-emergency-healthcare-system',
    demo: 'https://www.youtube.com/watch?v=TBlD6gbo3mQ',
    featured: false,
  },
  {
    name: "Aura'6 AI agent",
    category: 'AI / ML',
    image: Aura,
    description:
  'Aura’6 is an autonomous AI-powered revenue engine designed to help online businesses identify missed revenue opportunities and take intelligent actions. It uses multiple AI agents to analyse business data, recommend strategies, and support revenue growth.',

fullDescription:
  'Aura’6 – Autonomous Revenue Engine is an AI-powered multi-agent system designed to help businesses discover and recover lost revenue opportunities. It analyses business data to identify opportunities such as recovering failed payments, upselling existing customers, and reactivating inactive customers. The system uses six specialised AI agents to observe business performance, identify opportunities, reason about strategies, simulate potential outcomes, enforce governance rules, and execute and learn from actions. Its autonomous workflow follows an Observe, Detect, Reason, Simulate, Govern, Execute, Verify, Learn, and Re-plan cycle, enabling intelligent and controlled decision-making.',

features: [
  'Multi-agent AI architecture with six specialised agents.',
  'Identifies failed-payment recovery opportunities to reduce revenue loss.',
  'Suggests upselling opportunities for existing customers.',
  'Detects inactive customers and recommends reactivation strategies.',
  'Simulates potential impact and risks before taking action.',
  'Governance layer with Approved, Blocked, and Human Needed decisions.',
  'Continuous learning and re-planning based on execution results.',
],

tech: ['React', 'JavaScript', 'Node.js', 'AI/LLM APIs', 'REST APIs', 'Multi-Agent AI'],
    github: 'https://github.com/Preethika-rj/AI-agent-autonomous-revenue-engine',
    demo: 'https://youtu.be/RhKt-uxFTs8?si=WnGFSXyqfhIqjwUL',
    featured: false,
  },
]

// Internships and work experience, newest first.
// Dates are free-form text, e.g. "Jun 2025 – Aug 2025".
export const experience = [
  {
    role: 'Software Engineering Intern',
    company: 'Fleet studio',
    period: 'Jul 2026 ',
    points: [
      'Software Development Intern at Fleet Studio Technologies, gaining hands-on experience in JavaScript fundamentals, asynchronous programming, HTTP communication, REST APIs, and understanding how web applications interact with servers.',
    ],
  },
  {
    role: 'Student Ambassador',
    company: 'Google',
    period: 'Present',
    points: ['Selected as a Google Student Ambassador, representing Google’s student community and engaging with technology initiatives, learning opportunities, and campus activities. Developed skills in communication, leadership, community engagement, and promoting awareness of emerging technologies among students.',],
  },
  {
    role: 'Python Developer Intern',
    company: 'Infosys SpringBoard',
    period: 'Nov 2025 - Jan 2025',
    points: ['Completed a virtual internship through Infosys Springboard, gaining hands-on experience in Python programming, AI-driven cybersecurity, and threat intelligence. Collaborated on a Cyber Risk Assessment and Threat Intelligence project, applying technical knowledge to analyse vulnerabilities and understand security risks.',],
  },
  {
    role: 'Web Developer Intern',
    company: 'Internpe',
    period: 'Apr 2025 - May 2025',
    points: ['Completed a Web Development internship at InternPe, gaining hands-on experience in HTML, CSS, and JavaScript. Built interactive web projects, practised DOM manipulation, improved debugging skills, and strengthened frontend development fundamentals through practical tasks.',],
  },
]

// Education, newest first. "score" is your CGPA or percentage (or remove it).
// "details" is optional — set it to null to hide the line.
export const education = [
  {
    level: 'College',
    degree: 'B.Tech in Information Technology',
    school: 'Velammal Engineering College',
    period: '2024 – 2028',
    score: 'CGPA: 8.13',
    details: null,
  },
  {
    level: 'Higher Secondary',
    degree: 'Higher Secondary Education',
    school: 'Sri Ragavendra Matric hr.sec School',
    period: '2023 – 2024',
    score: 'Percentage: 86%',
    details: null,
  },
]

// Certificates shown in the gallery. Every certificate needs an "image".
//
// HOW TO ADD A CERTIFICATE IMAGE:
//   1. Drop the image file into the /public folder (create one named
//      "certificates" if you like), e.g. /public/certificates/aws-cert.png
//   2. Set this certificate's "image" field to "/certificates/aws-cert.png"
//
// Add as many certificates as you like — just copy one block, paste it at the
// bottom of this list, and fill in your details.
export const certificates = [
  {
    title: 'Foundation Associate',
    issuer: 'Oracle',
    year: '2025',
    image: i1,
    link: null,
  },
  {
    title: 'AI Essentials',
    issuer: 'Google',
    year: '2026',
    image: i2,
    link: null,
  },
  {
    title: 'Pragati- Cohort 6',
    issuer: 'Infosys SpringBoard',
    year: '2025',
    image: i3,
    link: null,
  },
  {
    title: 'Microsoft Copliot',
    issuer: 'Microsoft',
    year: '2026',
    image: i4,
    link: null,
  },
  {
    title: 'Relational Document Model',
    issuer: 'MongoDB skill',
    year: '2023',
    image: i5,
    link: null,
  },
  {
    title: 'OPenAI GPT-6',
    issuer: 'Infosys SpringBoard',
    year: '2025',
    image: i6,
    link: null,
  },
]
