import Image from "next/image";

type WorkCardProps = {
    title: string;
    description: string;
    href: string;
    imageSrc: string;
    imageAlt: string;
    tags: string[];
};

export default function WorkCard({ title, description, href, imageSrc, imageAlt, tags }: WorkCardProps) {
    return (
        <a href={href} target="_blank" rel="noreferrer noopener" className="group block border-2 border-nb-ink bg-white p-4 shadow-nb transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none sm:flex sm:gap-6 mb-12">
            <Image src={imageSrc} alt={imageAlt} width={1702} height={905} className="border-2 border-nb-ink h-auto mb-4 sm:mb-0 sm:w-48 sm:shrink-0"/>
            <div>
            <h3 className="font-display text-nb-ink group-hover:underline">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                    <li key={tag} className="border-2 border-nb-ink bg-nb-yellow px-3 py-1 text-xs font-bold text-nb-ink">
                        {tag}
                    </li>
                ))}
            </ul>
            </div>
        </a>
    );
}