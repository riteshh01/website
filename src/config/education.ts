export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  logo?: string;
  grade?: string;
};

export const education: EducationItem[] = [
  {
    school: "Chandigarh University Online",
    degree: "Master of Computer Applications",
    period: "2025 - 2027",
    logo: "/assets/college2.png",
    grade: "8.34 SGPA",
  },
  {
    school: "Babu Banarasi Das University",
    degree: "Bachelor of Computer Applications",
    period: "2022 - 2025",
    logo: "/assets/college1.png",
    grade: "8.58 CGPA",
  },
];

export const skills = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "FastAPI",
  "Machine Learning",
  "RAG",
  "LLMs",
  "IoT",
  "Docker",
];
