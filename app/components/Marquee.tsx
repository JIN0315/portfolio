const words = ["Next.js", "TypeScript", "Tailwind CSS", "Web Developer"];

export default function Marquee() {
    return (
        <div className="overflow-hidden border-y-2 border-nb-ink bg-nb-pink">
            <div className="flex w-max animate-marquee motion-reduce:animate-none">
                <ul className="flex shrink-0">
                    {words.map((word) => (
                        <li key={word} className="px-6 py-2 font-mono text-sm font-bold uppercase tracking-widest text-nb-ink">
                            {word} ✦
                        </li>
                    ))}
                </ul>
                <ul className="flex shrink-0" aria-hidden="true">
                    {words.map((word) => (
                        <li key={word} className="px-6 py-2 font-mono text-sm font-bold uppercase tracking-widest text-nb-ink">
                            {word} ✦
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}