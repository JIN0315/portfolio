type SkillRowProps = {
    period: string;
    skills: string[];
};

export default function SkillRow({ period, skills }: SkillRowProps) {
    return (
        <div className="mb-6 sm:flex sm:items-start sm:gap-6">
            <p className="mb-2 font-display text-nb-ink sm:mb-0 sm:w-24 sm:shrink-0">{period}</p>
            <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <li key={skill} className="border-2 border-nb-ink bg-nb-aqua px-3 py-1 text-xs font-bold text-nb-ink">
                        {skill}
                    </li>
                ))}
            </ul>
        </div>
    );
}