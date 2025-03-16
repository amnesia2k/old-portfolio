import {
  BookUser,
  BriefcaseBusiness,
  FolderDot,
  History,
  Home,
  MessagesSquare,
  Tag,
  User,
  Instagram,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";
import { IoLogoHtml5 } from "react-icons/io";
import { ImGit } from "react-icons/im";
import { TbBrandNextjs } from "react-icons/tb";
import { SiTypescript, SiTailwindcss } from "react-icons/si";
import { FaReact, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { DiCss3Full, DiJavascript1 } from "react-icons/di";
import { FiGithub } from "react-icons/fi";
import { RiTwitterXFill } from "react-icons/ri";
import { CiLinkedin } from "react-icons/ci";

export const navLinks = [
  {
    id: 1,
    icon: Home,
    label: "Home",
    href: "/",
  },

  {
    id: 2,
    icon: User,
    label: "About",
    href: "/about",
  },

  {
    id: 3,
    icon: History,
    label: "Experience",
    href: "/experience-&-education",
  },

  {
    id: 4,
    icon: BriefcaseBusiness,
    label: "Skills",
    href: "/skills",
  },

  // {
  //   id: 5,
  //   icon: Reviews,
  //   label: "Reviews",
  //   href: "/reviews",
  // },

  {
    id: 6,
    icon: FolderDot,
    label: "Projects",
    href: "/projects",
  },

  // {
  //   id: 7,
  //   icon: Tag,
  //   label: "Pricing",
  //   href: "/pricing-plan",
  // },

  {
    id: 7,
    icon: BookUser,
    label: "Contact",
    href: "/get-in-touch",
  },

  {
    id: 8,
    icon: MessagesSquare,
    label: "Questions",
    href: "/questions-&-answers",
  },
];

export const SideBar = [
  {
    id: 1,
    label: "About",
    href: "/",
  },

  // {
  //   id: 2,
  //   label: "Education",
  //   href: "/education",
  // },

  {
    id: 3,
    label: "Skills",
    href: "/skills",
  },

  {
    id: 4,
    label: "Projects",
    href: "/projects",
  },

  {
    id: 5,
    label: "Blog",
    href: "https://bloggng.netlify.app",
  },

  {
    id: 6,
    label: "Contact",
    href: "/contact",
  },
];

export const socialLinks = [
  {
    id: 1,
    icon: <FaWhatsapp />,
    href: "https://wa.me/2347015189425?text=Hi%20Olatilewa,%20my%20name%20is%20",
  },

  {
    id: 2,
    icon: <FiGithub />,
    href: "https://github.com/amnesia2k",
  },

  {
    id: 3,
    icon: <RiTwitterXFill />,
    href: "https://x.com/@ola_the_dev",
  },

  {
    id: 4,
    icon: <CiLinkedin />,
    href: "https://linkedin.com/in/olatilewaolatoye/",
  },

  {
    id: 5,
    icon: <FaInstagram />,
    href: "https://instagram.com/ola_the_dev_",
  },
];

export const technologies = [
  {
    id: 1,
    label: "HTML",
    icon: <IoLogoHtml5 />,
    color: "#F16529",
  },

  {
    id: 2,
    label: "CSS",
    icon: <DiCss3Full />,
    color: "#2965F1",
  },

  {
    id: 3,
    label: "JavaScript",
    icon: <DiJavascript1 />,
    color: "#F7DF1E",
  },

  {
    id: 4,
    label: "TailwindCSS",
    icon: <SiTailwindcss />,
    color: "#07B7D4",
  },

  {
    id: 5,
    label: "Git",
    icon: <ImGit />,
    color: "#F05032",
  },

  // {
  //   id: 6,
  //   label: "GitHub",
  //   icon: GitSVG,
  // },

  // {
  //   id: 7,
  //   label: "Figma",
  //   icon: FigmaSVG,
  // },

  {
    id: 8,
    label: "ReactJS",
    icon: <FaReact />,
    color: "#60DAFB",
  },

  {
    id: 9,
    label: "TypeScript",
    icon: <SiTypescript />,
    color: "#3074C0",
  },

  {
    id: 10,
    label: "NextJS",
    icon: <TbBrandNextjs />,
    color: "#111",
  },

  {
    id: 11,
    label: "React Native",
    icon: <FaReact />,
    color: "#60DAFB",
  },
];
