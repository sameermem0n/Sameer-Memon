import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { profile } from '../data/portfolio';

const links = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
];

function useActiveSection() {
    const [active, setActive] = useState('');

    useEffect(() => {
        const ids = ['top', ...links.map((l) => l.id)];
        const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' },
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return active;
}

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const active = useActiveSection();

    return (
        <header className="site-header sticky top-0 z-50 border-b border-line">
            <nav className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-6" aria-label="Main navigation">
                <a href="#top" className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand font-display text-sm font-bold text-brand-fg">
                        SM
                    </span>
                    <span className="font-display font-semibold tracking-tight text-fg">{profile.name}</span>
                </a>

                <ul className="hidden items-center gap-6 md:flex">
                    {links.map((l) => (
                        <li key={l.id}>
                            <a
                                href={`#${l.id}`}
                                aria-current={active === l.id ? 'true' : undefined}
                                className={`border-b-2 py-1 text-sm transition-colors ${
                                    active === l.id
                                        ? 'border-accent text-accent'
                                        : 'border-transparent text-muted hover:text-fg'
                                }`}
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <a
                        href={profile.cv}
                        download
                        className="button-primary hidden items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all sm:inline-flex"
                    >
                        Resume <Download size={15} />
                    </a>
                    <button
                        type="button"
                        className="grid h-10 w-10 place-items-center rounded-lg border border-line text-fg md:hidden"
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                    >
                        {open ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </nav>

            {open && (
                <ul id="mobile-menu" className="border-t border-line bg-bg px-6 py-3 md:hidden">
                    {links.map((l) => (
                        <li key={l.id}>
                            <a
                                href={`#${l.id}`}
                                onClick={() => setOpen(false)}
                                className="block py-2.5 text-fg"
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href={profile.cv} download className="inline-flex items-center gap-2 py-2.5 font-semibold text-accent">
                            Download resume <ArrowUpRight size={16} />
                        </a>
                    </li>
                </ul>
            )}
        </header>
    );
}
