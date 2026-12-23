import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { facts, profile } from '../data/portfolio';

const social = [
    { href: profile.github, label: 'GitHub', Icon: SiGithub },
    { href: profile.linkedin, label: 'LinkedIn', wordmark: 'in' },
];

export default function Hero() {
    return (
        <section id="top" className="relative overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20">
            <div className="hero-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] opacity-70 lg:block" />
            <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                    <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-sm font-medium text-muted">
                        <MapPin size={15} className="text-accent" aria-hidden="true" />
                        {profile.location}
                    </p>
                    <h1 className="max-w-3xl font-display text-[clamp(3.8rem,9vw,6.8rem)] leading-[0.91] font-bold tracking-[-0.065em] text-fg">
                        Sameer
                        <br />
                        <span className="text-accent">Memon</span>
                    </h1>
                    <p className="mt-7 max-w-2xl font-display text-2xl leading-snug font-medium text-fg sm:text-[1.8rem]">
                        {profile.headline}
                    </p>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                            href="#projects"
                            className="button-primary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all"
                        >
                            Explore my work <ArrowDownRight size={17} />
                        </a>
                        <a
                            href={profile.cv}
                            download
                            className="button-secondary inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-semibold text-fg transition-colors"
                        >
                            Download resume <ArrowDown size={16} />
                        </a>
                        <ul className="ml-1 flex items-center gap-1">
                            {social.map(({ href, label, Icon, wordmark }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        aria-label={label}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="grid h-10 w-10 place-items-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-accent"
                                    >
                                        {Icon ? <Icon size={20} /> : <span className="font-display text-sm font-bold">{wordmark}</span>}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="relative lg:col-span-5">
                    <div className="hero-card relative overflow-hidden rounded-2xl border border-line bg-surface p-7 sm:p-9">
                        <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-accent-soft" aria-hidden="true" />
                        <div className="relative">
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">A little about me</span>
                                <ArrowUpRight size={18} className="text-accent" aria-hidden="true" />
                            </div>
                            <div className="mt-9 flex items-center gap-5">
                                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-brand font-display text-3xl font-bold tracking-tight text-brand-fg">
                                    SM
                                </div>
                                <div>
                                    <p className="font-display text-xl font-semibold text-fg">{profile.name}</p>
                                    <p className="mt-1 text-sm text-muted">Software Engineering graduate</p>
                                </div>
                            </div>
                            <div className="mt-8 border-t border-line pt-6">
                                <p className="text-sm font-medium text-muted">I work across the stack</p>
                                <div className="mt-4 grid grid-cols-3 gap-2">
                                    {['React', 'Laravel', 'MySQL'].map((skill) => (
                                        <span key={skill} className="rounded-lg bg-bg px-3 py-2 text-center text-sm font-semibold text-fg">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <p className="mt-7 text-sm leading-relaxed text-muted">
                                Interested in building reliable, useful products with a thoughtful user experience.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <dl className="relative mx-auto mt-14 grid max-w-6xl gap-6 border-t border-line px-6 pt-7 sm:mt-16 md:grid-cols-3 md:gap-8">
                {facts.map((fact) => (
                    <div key={fact.label}>
                        <dt className="font-mono text-xs uppercase tracking-[0.13em] text-muted">{fact.label}</dt>
                        <dd className="mt-2 font-medium leading-snug text-fg">{fact.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
