import { GraduationCap } from 'lucide-react';
import Section from './Section';
import { education, profile } from '../data/portfolio';

export default function About() {
    return (
        <Section id="about" title="About me" intro="The person behind the pixels and pull requests.">
            <div className="max-w-2xl space-y-5 text-[1.05rem] leading-relaxed text-muted">
                {profile.about.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>

            <div className="mt-10 rounded-xl border border-line bg-surface p-5 sm:p-6">
                <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                        <GraduationCap size={22} />
                    </span>
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Education</p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-fg">{education.degree}</h3>
                        <p className="mt-1 text-sm text-muted">{education.school} · {education.period}</p>
                    </div>
                </div>
                <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-muted">{education.coursework}</p>
            </div>
        </Section>
    );
}
