export default function Section({ id, title, intro, wide = false, children }) {
    return (
        <section id={id} className="border-t border-line py-16 sm:py-24">
            <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-12 lg:gap-10">
                <header className={wide ? 'lg:col-span-12' : 'lg:col-span-4'}>
                    <div className={wide ? '' : 'lg:sticky lg:top-28'}>
                        <p className="mb-2 font-mono text-xs uppercase tracking-[0.17em] text-accent">A closer look</p>
                        <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight font-bold tracking-[-0.04em] text-fg">
                            {title}
                        </h2>
                        {intro && <p className="mt-3 max-w-sm leading-relaxed text-muted">{intro}</p>}
                    </div>
                </header>
                <div className={wide ? 'lg:col-span-12' : 'lg:col-span-8'}>{children}</div>
            </div>
        </section>
    );
}
