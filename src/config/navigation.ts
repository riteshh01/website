export const headerNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
] as const;

export const moreNav = [
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
  { label: "Achievements", href: "/achievements" },
] as const;

export const footerNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
  { label: "Achievements", href: "/achievements" },
] as const;

export const commandItems = [
  ...footerNav.map((item) => ({ label: item.label, href: item.href })),
  { label: "X", href: "https://x.com/_riteshh", external: true },
  { label: "GitHub", href: "https://github.com/riteshh01", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ritesh-patel-profile/", external: true },
  { label: "Email", href: "mailto:riteshapplication@gmail.com", external: true },
];
