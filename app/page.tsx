import WorkCard from "./components/WorkCard";
import SkillMarquee from "./components/SkillMarquee";
import { FaEnvelope, FaGithub} from "react-icons/fa6";
import { certifications } from "./data/certifications";

export default function Home() {
  return (
    <>
      <div className="mx-auto min-h-screen max-w-7xl px-6 py-12 md:px-12 md:py-16 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <header className="lg:sticky lg:top-0 lg:max-h-screen lg:w-[48%] lg:py-24 lg:flex lg:flex-col lg:justify-between mb-16 lg:mb-0">
            <div>
              <h1 className="inline-block border-2 border-nb-ink bg-nb-pink px-4 py-2 text-4xl tracking-tight text-nb-ink shadow-nb sm:text-5xl font-display">Jin Maekawa</h1>
              <h2 className="mt-6 text-lg font-display text-nb-ink sm:text-xl">大阪公立大学 工学部 情報工学科 B3</h2>
              <p className="mt-4 max-w-xs font-medium leading-relaxed">AIやWeb・アプリ開発に興味のある学生。大学祭を支える開発チームで、Webサービスを作っています。</p>
              <section className="mt-8 w-full max-w-80" aria-labelledby="cert-title">
                <h3 id="cert-title" className="font-mono text-xs font-bold uppercase tracking-widest text-nb-ink">
                  取得資格
                </h3>
                <ul className="mt-3 divide-y divide-dashed divide-nb-ink/40 border-y-2 border-nb-ink">
                  {certifications.map((cert) => (
                    <li key={cert.name} className="flex items-center justify-between gap-4 py-2 text-sm font-medium text-nb-ink">
                      <span>{cert.name}</span>
                      <time dateTime={cert.date} className="shrink-0 font-mono text-xs font-bold">
                        {cert.date.replace("-", ".")}
                      </time>
                    </li>
                  ))}
                </ul>
              </section>
              <nav className="mt-10 hidden w-80 border-2 border-nb-ink bg-white shadow-nb lg:block">
                <p className="border-b-2 border-nb-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-nb-ink">
                  Index
                </p>
                <ul className="divide-y divide-dashed divide-nb-ink/40">
                  <li>
                    <a
                      href="#about"
                      className="group flex items-center justify-between px-4 py-3 font-mono text-sm font-bold uppercase tracking-widest text-nb-ink transition hover:bg-nb-aqua"
                    >
                      <span>
                        <span className="mr-3 text-nb-ink/60">01</span>About
                      </span>
                      <span className="transition group-hover:translate-x-1">▶</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#works"
                      className="group flex items-center justify-between px-4 py-3 font-mono text-sm font-bold uppercase tracking-widest text-nb-ink transition hover:bg-nb-aqua"
                    >
                      <span>
                        <span className="mr-3 text-nb-ink/60">02</span>Works
                      </span>
                      <span className="transition group-hover:translate-x-1">▶</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#skills"
                      className="group flex items-center justify-between px-4 py-3 font-mono text-sm font-bold uppercase tracking-widest text-nb-ink transition hover:bg-nb-aqua"
                    >
                      <span>
                        <span className="mr-3 text-nb-ink/60">03</span>Skills
                      </span>
                      <span className="transition group-hover:translate-x-1">▶</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <ul className="flex items-center gap-5 mt-8">
              <li>
                <a href="mailto:sf24968m@st.omu.ac.jp" aria-label="メール" className="block border-2 border-nb-ink bg-white p-2 shadow-nb transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
                  <FaEnvelope size={22} />
                </a>
              </li>
              <li>
                <a href="https://github.com/n1h0njin" target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="block border-2 border-nb-ink bg-white p-2 shadow-nb transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
                  <FaGithub size={22} />
                </a>
              </li>
            </ul>
          </header>
          <main className="lg:w-[52%] lg:py-24">
            <section className="mb-24 scroll-mt-24" id="about">
              <h2 className="mb-8 inline-block border-2 border-nb-ink bg-nb-aqua px-3 py-1 font-mono text-base font-bold uppercase tracking-widest text-nb-ink shadow-nb">About</h2>
              <div className="space-y-4 border-2 border-nb-ink bg-white p-4 shadow-nb sm:p-6">
                <p className="font-medium leading-relaxed">大学ではプログラミングやAIをはじめとする情報工学の知識・技術を学び、<br />特にAIやWeb開発に興味を持っています。</p>
                <p className="font-medium leading-relaxed">大学祭実行委員会のOBで構成された開発チームにも所属し、<br />大学祭実行委員会の運営を支援するシステムの開発に取り組んでいます。</p>
                <p className="font-medium leading-relaxed">また、大学祭実行委員会では企画部長を務め、企画の立案・運営やメンバーのマネジメントを経験しました。<br />こうした経験を通じて培った主体性や課題解決力、チームで協力する力を<br />活かし、技術力を高めながら、チームやプロダクトに貢献できるエンジニアを目指しています。</p>
              </div>
            </section>
            <section className="mb-24 scroll-mt-24" id="works">
              <h2 className="mb-8 inline-block border-2 border-nb-ink bg-nb-aqua px-3 py-1 font-mono text-base font-bold uppercase tracking-widest text-nb-ink shadow-nb">Works</h2>
              <div className="space-y-8">
                <WorkCard
                  title="Albus HP"
                  description="大学祭を支援する開発チーム「Albus」の公式サイト。"
                  href="https://albus-tech.org/"
                  imageSrc="/albus.png"
                  imageAlt="Albus HPのトップページのスクリーンショット"
                  tags={["Next.js", "TypeScript", "Tailwind CSS"]}
                />
                <WorkCard
                  title="Whisper Studio"
                  description={"動画の字幕を自動生成するツール。\nOpenAIのWhisper APIを利用して、動画から音声を\n抽出し、字幕を生成することができます。"}
                  imageSrc="/whisper_studio.png"
                  imageAlt="Whisper Studioの画面のスクリーンショット"
                  tags={["Whisper API", "Python"]}
                />
              </div>
            </section>
            <section className="mb-24 scroll-mt-24" id="skills">
              <h2 className="mb-8 inline-block border-2 border-nb-ink bg-nb-aqua px-3 py-1 font-mono text-base font-bold uppercase tracking-widest text-nb-ink shadow-nb">Skills</h2>
              <SkillMarquee />
            </section>
          </main>
        </div>
      </div>
    </>
  );
}
