import Section from './Section';
import { skillGroups, strengths } from '../data/portfolio';

export default function Skills() {
    return (
        <Section id="skills" title="My toolkit" intro="Tools and technologies I have used across projects and internships.">
            <div className="divide-y divide-line border-y border-line">
                {skillGroups.map((g) => (
                    <div key={g.title} className="grid gap-4 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                        <h3 className="font-display text-base font-semibold text-fg">{g.title}</h3>
                        <ul className="flex flex-wrap gap-2.5">
                            {g.items.map(({ name, Icon }) => (
                                <li key={name} className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm">
                                    {Icon && <Icon size={20} color="default" aria-hidden="true" />}
                                    <span className="font-medium text-fg">{name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
                <div className="grid gap-3 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <h3 className="font-display text-base font-semibold text-fg">How I work</h3>
                    <p className="text-muted">{strengths}</p>
                </div>
            </div>
        </Section>
    );
}
