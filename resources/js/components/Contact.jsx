import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Send } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import Section from './Section';
import { profile } from '../data/portfolio';

const input =
    'mt-2 w-full rounded-lg border border-line bg-bg px-3.5 py-3 text-base text-fg outline-none transition-colors placeholder:text-muted/60 focus:border-accent';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ state: 'idle', errors: {}, message: '' });

    const update = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const submit = async (event) => {
        event.preventDefault();
        setStatus({ state: 'sending', errors: {}, message: '' });

        const token = document.querySelector('meta[name="csrf-token"]')?.content;
        if (!token) {
            setStatus({
                state: 'error',
                errors: {},
                message: 'The security token is missing. Refresh the page and try again.',
            });
            return;
        }

        try {
            const response = await fetch('/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                body: JSON.stringify(form),
            });
            const data = await response.json();

            if (response.ok) {
                setForm({ name: '', email: '', message: '' });
                setStatus({ state: 'success', errors: {}, message: data.message });
                return;
            }

            setStatus({
                state: 'error',
                errors: data.errors ?? {},
                message: data.message ?? 'Your message could not be sent. Please try again.',
            });
        } catch {
            setStatus({
                state: 'error',
                errors: {},
                message: 'Could not send your message. Please try again or email me directly.',
            });
        }
    };

    const fieldError = (name) =>
        status.errors[name] && <span className="mt-1.5 block text-sm text-red-600 dark:text-red-300">{status.errors[name][0]}</span>;

    return (
        <Section
            id="contact"
            title="Let's connect"
            intro="Interested in a role, a collaboration or just want to say hello? I would be glad to hear from you."
            wide
        >
            <div className="mx-auto max-w-5xl">
                <ul className="flex flex-wrap items-center gap-x-7 gap-y-4 border-b border-line pb-6 text-sm text-muted">
                    <li>
                        <a
                            href={`mailto:${profile.email}`}
                            className="inline-flex items-center gap-2 font-medium text-fg transition-colors hover:text-accent"
                        >
                            <Mail size={17} className="text-accent" />
                            {profile.email}
                            <ArrowUpRight size={15} />
                        </a>
                    </li>
                    <li>
                        <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-accent">
                            <SiGithub size={17} /> GitHub
                        </a>
                    </li>
                    <li>
                        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-accent">
                            <span className="grid h-[17px] w-[17px] place-items-center rounded-sm border border-current font-display text-[10px] font-bold">in</span>
                            LinkedIn
                        </a>
                    </li>
                    <li className="inline-flex items-center gap-2">
                        <MapPin size={16} /> {profile.location}
                    </li>
                </ul>

                <form onSubmit={submit} className="mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-8" noValidate>
                    <div className="mb-6">
                        <h3 className="font-display text-2xl font-semibold text-fg">Send a message</h3>
                        <p className="mt-1 text-sm text-muted">Share a few details and I will get back to you.</p>
                    </div>
                    <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
                        <label className="block text-sm font-medium text-fg">
                            Name
                            <input name="name" value={form.name} onChange={update} className={input} autoComplete="name" maxLength={100} required />
                            {fieldError('name')}
                        </label>
                        <label className="block text-sm font-medium text-fg">
                            Email
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={update}
                                className={input}
                                autoComplete="email"
                                maxLength={254}
                                required
                            />
                            {fieldError('email')}
                        </label>
                        <label className="block text-sm font-medium text-fg md:col-span-2">
                            Message
                            <textarea name="message" rows={5} value={form.message} onChange={update} className={input} maxLength={5000} required />
                            {fieldError('message')}
                        </label>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                        <button
                            type="submit"
                            disabled={status.state === 'sending'}
                            className="button-primary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {status.state === 'sending' ? 'Sending…' : 'Send message'} <Send size={15} />
                        </button>
                        <p
                            role="status"
                            aria-live="polite"
                            className={`text-sm ${status.state === 'success' ? 'text-accent' : 'text-red-600 dark:text-red-300'}`}
                        >
                            {(status.state === 'success' || (status.state === 'error' && !Object.keys(status.errors).length)) && status.message}
                        </p>
                    </div>
                </form>
            </div>
        </Section>
    );
}
