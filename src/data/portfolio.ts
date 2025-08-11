import { Experience, Achievement, Project, Education, Skill, Contact } from '../types/portfolio';

export const experiences: Experience[] = [
  {
    title: "Open Source Contributor",
    organization: "GirlScript Summer of Code",
    duration: "July 2025 – Present",
    description: "Raised issues, deployed Podman, added toggle buttons and many more."
  },
  {
    title: "Open Source Contributor",
    organization: "Social Summer of Code",
    duration: "June 2025 – August 2025",
    description: "Worked on issue raising and feature contributions."
  },
  {
    title: "Research & Promotion Intern",
    organization: "Evepaper",
    duration: "July 2025 – Present",
    description: "Wrote research articles on career, marketing, and finance."
  },
  {
    title: "Member",
    organization: "Women Techmakers",
    duration: "Dec 2024 – Present",
    description: ""
  },
  {
    title: "Full Stack Developer",
    organization: "Civora Nexus",
    duration: "July 2025 – August 2025",
    description: "Integrated MongoDB S3 into secure file sharing system."
  },
];

export const achievements: Achievement[] = [
  {
    title: "Apprentice at CodessCafe"
  },
  {
    title: "Scholar at SheFi (twice)"
  },
  {
    title: "Apprentice at Infosys Pragati Cohort 4.0"
  },
  {
    title: "Mentee at Code Without Barriers by Microsoft"
  }
];

export const projects: Project[] = [
  {
    name: "CropChain",
    description: "Enables Transparent Tracking of Crop Supply Chains using Blockchain Technologies.",
    link: "https://github.com/Nitya-003/CropChain"
  },
  {
    name: "Careerz",
    description: "Career Mapping Tool.",
    link: "https://careerz.vercel.app/"
  },
  {
    name: "InnerHue",
    description: "Mood tracking system.",
    link: "https://inner-hue.vercel.app/"
  }
];

export const education: Education[] = [
  {
    degree: "BTech in Computer Science and Engineering",
    institution: "Panipat Institute of Engineering and Technology",
    duration: "2024–2028",
    details: ""
  },
  {
    degree: "12th Grade",
    institution: "Govt. Senior Secondary School Beholi, BSEH",
    duration: "2024",
    details: "Medical + Additional Maths, 85.8%"
  },
  {
    degree: "10th Grade",
    institution: "Maharana Pratap Public School, CBSE",
    duration: "2022",
    details: "96%"
  }
];

export const skills: Skill[] = [
  { name: "JavaScript", category: "technical" },
  { name: "Java", category: "technical" },
  { name: "React.js", category: "technical" },
  { name: "Node.js", category: "technical" },
  { name: "Express.js", category: "technical" },
  { name: "MongoDB", category: "technical" },
  { name: "HTML", category: "technical" },
  { name: "CSS", category: "technical" },
  { name: "C", category: "technical" },
  { name: "C++", category: "technical" },
  { name: "Blockchain", category: "technical" },
  { name: "Data Structures", category: "technical" },
  { name: "Algorithms", category: "technical" },
  { name: "GitHub", category: "tools" },
  { name: "Figma", category: "tools" },
  { name: "Postman API", category: "tools" },
  { name: "Adobe Express", category: "tools" },
  { name: "Creative Writing", category: "soft" },
  { name: "Public Speaking", category: "soft" },
  { name: "Communication", category: "soft" },
  { name: "Problem Solving", category: "soft" },
  { name: "Design Thinking", category: "soft" },
  { name: "Product Management", category: "soft" },
];

export const contact: Contact = {
  email: "nityagosain@gmail.com",
  linkedin: "https://www.linkedin.com/in/nitya-gosain1103?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  github: "https://github.com/Nitya-003"
};
