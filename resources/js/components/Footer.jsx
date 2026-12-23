import { ArrowUp } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { profile } from '../data/portfolio';

export default function Footer() {
    return (
        <footer>
            <div className="ajrak" aria-hidden="true" />
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
                <p>
                    © {new Date().getFullYear()} {profile.name}. Built with care using Laravel and React.
                </p>
                <div className="flex items-center gap-5">
                    <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-accent">
                        <SiGithub size={18} />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent">
                        <span className="grid h-[18px] w-[18px] place-items-center rounded-sm border border-current font-display text-[10px] font-bold">in</span>
                    </a>
                    <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
                        Back to top <ArrowUp size={14} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
