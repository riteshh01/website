import { heroConfig } from "@/config/hero";

export const aboutConfig = {
  headline: ["Curiosity shaped", "my engineering journey."],

  intro:
    "I'm Ritesh Patel — a **software engineer** passionate about **Backend Engineering**, **System Designs**, and solving real-world problems. I enjoy building products from scratch, exploring new technologies, and continuously improving both my technical skills and the way I think.",

  quote:
    "For me, software engineering isn't about writing code—it's about staying curious, solving meaningful problems, and never stopping the learning process.",

  traits: ["Curious", "Builder", "Learner", "Persistent"] as const,

  traitStyles: {
    Curious:
      "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-300",
    Builder:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/80 dark:bg-emerald-950/40 dark:text-emerald-300",
    Learner:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-300",
    Persistent:
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800/80 dark:bg-violet-950/40 dark:text-violet-300",
  },

  meta: [
    { label: "Location", value: heroConfig.location },
    { label: "Status", value: "Open to opportunities" },
    { label: "Focus", value: "Backend Engineer · Full-Stack · Problem Solving" },
  ],

  story: {
    title: "My Journey",

    paragraphs: [
      "My journey into software engineering began in **2022** when I started pursuing a **Bachelor of Computer Applications (BCA)** at **Babu Banarasi Das University**. Before college, I barely knew anything about computer science—the last time I had formally studied computers was back in **8th grade**. I wasn't choosing computers because I already knew programming. I choose it because I believed it was a field driven by **curiosity**, creativity, and problem-solving rather than repetitive work.",

      "That belief turned out to be true. Throughout my three years of BCA, I learned the fundamentals from the ground up—starting with **HTML, CSS, and JavaScript**, eventually moving into the **MERN stack** with React, Node.js, Express.js, and MongoDB. Every new technology felt like another puzzle to solve, and with every project I became more certain that software engineering was the career I genuinely wanted to pursue.",

      "Alongside web development, I invested a lot of time in **Data Structures and Algorithms** to strengthen my problem-solving skills. I regularly solved problems on **LeetCode** and **Codeforces**, not just to prepare for interviews but to train myself to think more logically and approach complex problems with confidence. Those experiences taught me persistence far more than any classroom lecture could.",

      "As graduation approached, I wanted to continue learning while gaining real industry experience. Instead of pursuing a traditional full-time master's degree, I enrolled in an **online MCA at Chandigarh University** so I could work alongside my studies. Soon after, I joined a company as a **Web Developer**, where I experienced how real products are built, collaborated with teams, worked with production codebases, and learned practices that can't be taught through tutorials alone.",

      "Today, my interests have expanded beyond traditional web development into **Artificial Intelligence**, **System Design**, **Handling Millions of Users**, and modern developer tools. I still enjoy building full-stack applications, but I'm increasingly fascinated by how AI can solve practical problems and improve user experiences. My journey is still at the beginning, and I'm excited to keep learning, building, and exploring wherever technology leads next.",
    ],
  },

  principles: {
    title: "How I Work",

    items: [
      {
        title: "Stay Curious",
        description:
          "Curiosity has been the driving force behind every skill I've learned. Every new technology starts with asking 'How does this work?'",
      },
      {
        title: "Learn by Building",
        description:
          "I understand concepts best by creating projects, experimenting, making mistakes, and improving through iteration.",
      },
      {
        title: "Never Stop Improving",
        description:
          "Whether it's solving DSA problems, reading documentation, or exploring AI, I believe consistent progress compounds over time.",
      },
      {
        title: "Build Things That Matter",
        description:
          "Good software isn't just technically impressive—it should solve real problems and create value for the people using it.",
      },
    ],
  },

  beyond: {
    title: "Beyond Engineering",

    paragraphs: [
      "Outside of work, I enjoy solving competitive programming problems, reading about emerging AI technologies, writing technical articles, and exploring new developer tools. I'm always looking for opportunities to learn something that pushes my understanding a little further.",

      "I believe the best engineers never stop being students. That's the mindset I try to carry every day—stay curious, keep building, and keep learning.",
    ],
  },

  connectLinks: [
    {
      name: "Email",
      href: "mailto:riteshapplication@gmail.com",
      icon: "mail" as const,
    },
    {
      name: "X",
      href: "https://x.com/_riteshh",
      icon: "x" as const,
    },
    {
      name: "GitHub",
      href: "https://github.com/riteshh01",
      icon: "github" as const,
    },
  ],
};