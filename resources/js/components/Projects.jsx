import { ArrowUpRight, ClipboardCheck, HeartPulse, ListTodo, PanelsTopLeft, ShoppingBag } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import Section from './Section';
import { projects } from '../data/portfolio';

const projectTypes = {
    hospital: { label: 'HEALTHCARE WEBSITE', Icon: HeartPulse },
    crm: { label: 'CRM APPLICATION', Icon: PanelsTopLeft },
    store: { label: 'E-COMMERCE', Icon: ShoppingBag },
    exam: { label: 'ONLINE EXAM PLATFORM', Icon: ClipboardCheck },
    productivity: { label: 'TASK MANAGER', Icon: ListTodo },
    default: { label: 'PROJECT', Icon: PanelsTopLeft },
};

function ProjectCover({ project, number }) {
    const type = projectTypes[project.kind] ?? projectTypes.default;
    const coverKind = projectTypes[project.kind] ? project.kind : 'default';
    const Icon = type.Icon;

    return (
        <div
            aria-hidden="true"
            className={`project-cover project-cover-${coverKind} ${project.previewImage ? 'project-cover-preview' : ''} relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-xl p-5 sm:p-7`}
        >
            {project.previewImage && (
                <>
                    <img src={project.previewImage} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/45" />
                </>
            )}
            <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[0.65rem] font-semibold tracking-[0.16em]">{project.category ?? type.label}</span>
                <span className="font-mono text-xs opacity-70">{String(number).padStart(2, '0')}</span>
            </div>
            {!project.previewImage && (
                <>
                    <span className="project-cover-orbit absolute -right-10 top-4 h-48 w-48 rounded-full border" />
                    <span className="project-cover-orbit absolute -right-2 top-12 h-32 w-32 rounded-full border" />
                    <div className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl border border-current/15 bg-white/25 backdrop-blur-sm">
                        <Icon size={28} strokeWidth={1.6} />
                    </div>
                </>
            )}
            <div className="relative z-10 max-w-[85%]">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.15em] opacity-70">Sameer Memon · Selected work</p>
                <p className="mt-1 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{project.title}</p>
            </div>
        </div>
    );
}

function Tags({ tags = [] }) {
    return (
        <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
                <li key={tag} className="rounded-md border border-line px-2.5 py-1 text-xs font-medium text-muted">
                    {tag}
                </li>
            ))}
        </ul>
    );
}

function ProjectDetails({ project, featured = false }) {
    return (
        <div>
            <p className="font-mono text-xs uppercase tracking-[0.13em] text-muted">
                {project.period}{featured ? ' · Featured project' : ''}
            </p>
            <h3 className={`mt-2 font-display font-semibold tracking-tight text-fg ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
                {project.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
            <div className="mt-4">
                <Tags tags={project.tags ?? []} />
            </div>
            {(project.link || project.sourceLink) && (
                <div className="mt-6 flex flex-wrap gap-3">
                    {project.link && (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="button-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all"
                        >
                            View live project <ArrowUpRight size={16} />
                        </a>
                    )}
                    {project.sourceLink && (
                        <a
                            href={project.sourceLink}
                            target="_blank"
                            rel="noreferrer"
                            className="button-secondary inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-fg transition-colors"
                        >
                            <SiGithub size={16} /> Source code
                        </a>
                    )}
                </div>
            )}
        </div>
    );
}

export default function Projects() {
    const featured = projects.find((project) => project.featured);
    const rest = projects.filter((project) => !project.featured);

    return (
        <Section
            id="projects"
            title="Selected work"
            intro="A few projects that show how I approach useful, user-focused web applications."
            wide
        >
            {featured && (
                <article className="grid gap-6 rounded-2xl border border-line bg-surface p-4 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-9">
                    <div className="lg:col-span-7">
                        <ProjectCover project={featured} number={1} />
                    </div>
                    <div className="lg:col-span-5">
                        <ProjectDetails project={featured} featured />
                    </div>
                </article>
            )}

            <div className="mt-8 grid gap-5 border-t border-line pt-8 md:grid-cols-3">
                {rest.map((project, index) => (
                    <article key={project.title} className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
                        <ProjectCover project={project} number={index + 2} />
                        <div className="mt-5">
                            <ProjectDetails project={project} />
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
}
