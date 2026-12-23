import Section from './Section';
import { experience } from '../data/portfolio';

export default function Experience() {
    return (
        <Section id="experience" title="Experience" intro="Hands-on experience across full-stack and front-end development.">
            <ol className="relative divide-y divide-line border-y border-line">
                {experience.map((e) => (
                    <li key={e.role + e.company} className="grid gap-3 py-7 sm:grid-cols-[10rem_1fr] sm:gap-7 sm:py-8">
                        <p className="font-mono text-xs leading-relaxed text-muted tabular-nums sm:pt-1">{e.period}</p>
                        <div>
                            <h3 className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">{e.role}</h3>
                            <p className="mt-1 font-medium text-accent">
                                {e.company}, {e.place}
                            </p>
                            <ul className="mt-4 max-w-2xl space-y-2.5 text-[0.98rem] text-muted">
                                {e.points.map((p) => (
                                    <li key={p} className="relative pl-5">
                                        <span className="absolute left-0 top-[0.75em] h-1.5 w-1.5 rounded-full bg-accent" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
    );
}
