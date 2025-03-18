import { IoLogoHtml5 } from "react-icons/io";
import { ImGit } from "react-icons/im";
import { TbBrandNextjs } from "react-icons/tb";
import { SiTypescript, SiTailwindcss } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { DiCss3Full, DiJavascript1 } from "react-icons/di";

const navLinks = [
  {
    id: 1,
    link: "Home",
    href: "",
  },

  {
    id: 2,
    link: "About",
    href: "about",
  },

  {
    id: 3,
    link: "Projects",
    href: "projects",
  },

  {
    id: 4,
    link: "Contact",
    href: "contact",
  },
];

const homeBtn = [
  {
    id: 1,
    link: "View Projects",
    href: "projects",
    classes:
      "bg-blue-500 text-white transition relative overflow-hidden hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]",
  },

  {
    id: 2,
    link: "Contact Me",
    href: "contact",
    classes:
      "border border-blue-500/50 text-blue-500 transition-all duration-100 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-blue-500/10",
  },
];

const technologies = [
  {
    id: 1,
    label: "HTML",
    icon: <IoLogoHtml5 />,
    color: "#F16529",
  },
  {
    id: 2,
    label: "JavaScript",
    icon: <DiJavascript1 />,
    color: "#F7DF1E",
  },

  {
    id: 3,
    label: "CSS",
    icon: <DiCss3Full />,
    color: "#2965F1",
  },

  {
    id: 4,
    label: "TypeScript",
    icon: <SiTypescript />,
    color: "#3074C0",
  },

  {
    id: 5,
    label: "TailwindCSS",
    icon: <SiTailwindcss />,
    color: "#07B7D4",
  },

  {
    id: 6,
    label: "Git",
    icon: <ImGit />,
    color: "#F05032",
  },

  {
    id: 7,
    label: "ReactJS",
    icon: <FaReact />,
    color: "#60DAFB",
  },

  {
    id: 8,
    label: "NextJS",
    icon: <TbBrandNextjs />,
    color: "#fff",
  },

  {
    id: 9,
    label: "React Native",
    icon: <FaReact />,
    color: "#60DAFB",
  },
];

const education = {
  title: "Education",
  details: [
    {
      id: 1,
      deg: "OND in Computer Engineering",
      inst: "Yaba College of Tech. (2018 - 2018)",
    },

    {
      id: 2,
      deg: "Frontend Development Certification",
      inst: "KodeCamp (2024)",
    },

    {
      id: 3,
      deg: "Frontend Development Certification",
      inst: "ALX Africa (2024 - 2025)",
    },
  ],
};

const experience = {
  title: "Work Experience",
  details: [
    {
      id: 1,
      comp: "Administrative Assistant at WSTM, Lagos (2023 - Present)",
      desc: "Worked with the Accounting Department and developed an efficient method to streamline jobs.",
    },

    {
      id: 2,
      comp: "Intern at HNG Africa (2025)",
      desc: "Built micro frontend projects while learning advanced concepts and standard practices.",
    },
  ],
};

export { homeBtn, navLinks, technologies, education, experience };
