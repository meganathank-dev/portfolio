export type Project = {
  slug: string;
  number: string;
  category: string;
  title: string;
  short: string;
  description: string;
  stack: string[];
  live?: string;
  github?: string;
  design?: string;
  accent: 'pink' | 'lime' | 'violet' | 'orange' | 'blue' | 'cream';
  kind: 'dashboard' | 'code' | 'results' | 'mobile' | 'cafe' | 'portfolio';
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: 'devorbia', number: '01', category: 'FULL-STACK PLATFORM', title: 'DevOrbia',
    short: 'A workspace for people, projects and progress.',
    description: 'An organizational management platform concept designed to bring projects, tasks, employees and teams into one coordinated workspace. The experience focuses on structured workflows, role-based access and clearer visibility across day-to-day work.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Electron', 'Gemini API'],
    live: 'https://devorbia.vercel.app/', github: 'https://github.com/meganathank-dev/devorbia', accent: 'pink', kind: 'dashboard',
    highlights: ['Organization and team-oriented workspace', 'Project and task coordination flows', 'Role-based access approach', 'Performance and progress visibility'],
  },
  {
    slug: 'codeflow-visualizer', number: '02', category: 'FULL-STACK APPLICATION', title: 'CodeFlow Visualizer',
    short: 'Making program execution easier to follow.',
    description: 'A multi-language code visualization platform intended to demonstrate program execution step by step. It brings visual learning to JavaScript, Python, Java and SQL concepts through a guided interface.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Docker', 'Data Structures & Algorithms'],
    live: 'https://codeflow-visualizer-zeta.vercel.app/', github: 'https://github.com/meganathank-dev/codeflow-visualizer', accent: 'lime', kind: 'code',
    highlights: ['Step-by-step execution concept', 'Multi-language learning focus', 'Visual-first developer experience', 'Full-stack application architecture'],
  },
  {
    slug: 'college-result-portal', number: '03', category: 'FULL-STACK APPLICATION', title: 'College Result Portal',
    short: 'A simpler way to publish and access academic results.',
    description: 'A result publishing portal designed to help students access examination results and support administrators with result-management workflows. The application uses separate student and administrator access patterns.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'REST API'],
    live: 'https://college-result-portal-bay.vercel.app/', github: 'https://github.com/meganathank-dev/college-result-portal', accent: 'violet', kind: 'results',
    highlights: ['Student and administrator access', 'JWT-based authentication', 'REST API integration', 'MongoDB-backed result management'],
  },
  {
    slug: 'food-ordering-app-design', number: '04', category: 'UI / UX DESIGN', title: 'Food Ordering App Design',
    short: 'A mobile ordering experience shaped around clarity.',
    description: 'A mobile application design focused on clean navigation, food presentation and a consistent user experience. The project explores interface structure, wireframing and interactive prototyping in Figma.',
    stack: ['Figma', 'UI Design', 'UX Design', 'Prototyping', 'Wireframing'],
    design: 'https://www.figma.com/proto/qQLqUEvRHeWZq7qeKwapA9/Food-App?node-id=0-1&t=NoYZngfL1Q6H9SpA-1', accent: 'orange', kind: 'mobile',
    highlights: ['Mobile-first screen design', 'Navigation and content hierarchy', 'Wireframes and prototype flow', 'Consistent interface components'],
  },
  {
    slug: 'rosewood-brew-cafe', number: '05', category: 'FRONTEND WEBSITE', title: 'Rosewood Brew Café',
    short: 'A responsive web presence for a café concept.',
    description: 'A responsive café website featuring an elegant interface and mobile-friendly layout. This project demonstrates semantic page structure, responsive styling and a cohesive visual presentation.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    live: 'https://rosewood-brew-boutique-cafe.vercel.app/', github: 'https://github.com/meganathank-dev/rosewood-brew-boutique-cafe', accent: 'cream', kind: 'cafe',
    highlights: ['Responsive page layouts', 'Semantic HTML structure', 'Consistent visual styling', 'Mobile-friendly navigation'],
  },
  {
    slug: 'personal-portfolio', number: '06', category: 'FRONTEND WEBSITE', title: 'Personal Portfolio',
    short: 'A home for selected work and professional details.',
    description: 'A personal portfolio website created to present projects, skills, learning experiences and a professional profile. This new edition rebuilds the experience with a component-based frontend architecture.',
    stack: ['React', 'TypeScript', 'Vite', 'GSAP', 'Framer Motion', 'Lenis'],
    github: 'https://github.com/meganathank-dev/portfolio', accent: 'blue', kind: 'portfolio',
    highlights: ['Component-based frontend structure', 'Responsive multi-section experience', 'Motion-led interactions', 'Dedicated project detail routes'],
  },
];

export const internships = [
  { role: 'Python Intern', company: 'Imagecon India Private Limited', date: '02 Jul – 11 Jul 2025', detail: 'Worked through Python programming fundamentals and mentor-guided practical exercises; contributed to a project titled “Revolutionizing Healthcare Insights Through Python.”', tags: ['Python', 'Programming fundamentals'] },
  { role: 'Full Stack Development Intern', company: 'NoviTech R&D Private Limited', date: '19 Aug – 19 Sep 2025', detail: 'Gained practical exposure to frontend and backend development, MERN workflows, CRUD operations, REST APIs and frontend-backend integration.', tags: ['MERN Stack', 'REST APIs'] },
  { role: 'UI/UX Design Intern', company: 'NoviTech R&D Private Limited', date: '19 Aug – 19 Sep 2025', detail: 'Explored interface design, user experience principles, wireframing and design workflows.', tags: ['UI Design', 'UX Principles'] },
  { role: 'MERN Stack Intern', company: 'NoviTech R&D Private Limited', date: '20 Sep – 20 Dec 2025', detail: 'Further practical exposure to MongoDB, Express.js, React.js and Node.js through full-stack application work.', tags: ['MongoDB', 'Express', 'React', 'Node.js'] },
  { role: 'MERN Stack Intern', company: 'Aalan Info Tech / Tech Soft', date: '16 Dec 2025 – 03 Jan 2026', detail: 'Worked with MERN fundamentals, CRUD operations, Bootstrap integration and API testing using Postman.', tags: ['MERN Stack', 'Bootstrap', 'Postman'] },
  { role: 'Python Web Application Intern', company: 'Dev Technology Solutions', date: '25 May – 11 Jun 2026', detail: 'Practical internship exposure in Python web application development.', tags: ['Python', 'Web Applications'] },
];

export const certifications = [
  { name: 'Python Essentials 1', issuer: 'Cisco Networking Academy', date: 'Jul 2025', type: 'Programming' },
  { name: 'Google Analytics Certification', issuer: 'Google', date: '', type: 'Analytics' },
  { name: 'AWS Solutions Architecture Job Simulation', issuer: 'Amazon Web Services · Forage', date: '', type: 'Cloud' },
  { name: 'Cyber Job Simulation', issuer: 'Deloitte Australia · Forage', date: '', type: 'Cybersecurity' },
  { name: 'Data Structures & Algorithms Foundation', issuer: 'NoviTech R&D Private Limited', date: 'Jul 2026', type: 'Computer Science' },
  { name: 'MongoDB from Zero to CRUD: Hands-on Database Workshop', issuer: 'GUVI · HCL', date: 'Mar 2026', type: 'Database' },
  { name: 'Full Stack Development Course', issuer: 'NoviTech R&D Private Limited', date: 'Aug – Sep 2025', type: 'Development' },
  { name: 'UI/UX Design Course', issuer: 'NoviTech R&D Private Limited', date: 'Jul – Aug 2025', type: 'Design' },
];

export const skillGroups = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Responsive Design'] },
  { title: 'UI / UX', items: ['Figma', 'Wireframing', 'Prototyping', 'UI Design', 'UX Principles'] },
  { title: 'Backend & Data', items: ['Node.js', 'Express.js', 'MongoDB', 'SQL', 'REST APIs'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Render'] },
];
