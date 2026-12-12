import { skills } from "../data/skills";

function CardList({ hidden = false }: { hidden?: boolean }) {
    return (
    <ul className="flex shrink-0" aria-hidden={hidden || undefined}>
        {skills.map((skill) => {
        const Icon = skill.icon;
        return (
            <li
            key={skill.name}
            className="mr-4 flex h-40 w-40 shrink-0 flex-col items-center justify-between border-2 border-nb-ink bg-white p-4 shadow-nb"
            >
            <Icon size={40} />
            <p className="font-display text-base whitespace-nowrap text-nb-ink">{skill.name}</p>
            <p className="font-mono text-xs font-bold text-nb-ink">{skill.period}</p>
            </li>
        );
        })}
    </ul>
    );
}

export default function SkillMarquee() {
    return (
    <div className="overflow-hidden pb-3">
        <div className="flex w-max animate-marquee motion-reduce:animate-none hover:[animation-play-state:paused]">
        <CardList />
        <CardList hidden />
        </div>
    </div>
    );
}