import type { IconType } from "react-icons";
import {
    SiC, SiCplusplus, SiHtml5, SiCss, SiJavascript, SiPython,
    SiGit, SiGithub, SiNextdotjs, SiReact, SiTailwindcss, SiTypescript,
} from "react-icons/si";

export type Skill = { name: string; period: string; icon: IconType };

export const skills: Skill[] = [
    { name: "C", period: "2年", icon: SiC },
    { name: "C++", period: "2年", icon: SiCplusplus },
    { name: "HTML", period: "1年", icon: SiHtml5 },
    { name: "CSS", period: "1年", icon: SiCss },
    { name: "JavaScript", period: "1年", icon: SiJavascript },
    { name: "Python", period: "1年", icon: SiPython },
    { name: "Git", period: "1年", icon: SiGit },
    { name: "GitHub", period: "1年", icon: SiGithub },
    { name: "Next.js", period: "1年未満", icon: SiNextdotjs },
    { name: "React", period: "1年未満", icon: SiReact },
    { name: "Tailwind CSS", period: "1年未満", icon: SiTailwindcss },
    { name: "TypeScript", period: "1年未満", icon: SiTypescript },
];