import { Link } from 'react-router-dom'
import heroImage from '../assets/hero.png'

const tools = [
    {
        number: '01',
        title: 'Password generator',
        description: 'Build a unique password and tune its length and character mix in seconds.',
        to: '/password',
        label: 'Create a password',
        tone: 'from-orange-50 to-amber-100',
        icon: (
            <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-16 w-16">
                <rect x="12" y="27" width="40" height="29" rx="7" fill="#fff" stroke="#c2410c" strokeWidth="3" />
                <path d="M21 27v-7a11 11 0 0 1 22 0v7" stroke="#c2410c" strokeWidth="4" strokeLinecap="round" />
                <circle cx="32" cy="40" r="3" fill="#c2410c" />
                <path d="M32 43v5" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />
                <path d="M48 10v8m-4-4h8" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        number: '02',
        title: 'Background colors',
        description: 'Try a new color palette and see the page change as you explore.',
        to: '/bgchange',
        label: 'Explore colors',
        tone: 'from-violet-50 to-fuchsia-100',
        icon: (
            <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-16 w-16">
                <path d="M32 8a24 24 0 1 0 0 48h3a6 6 0 0 0 4.4-10.1 4 4 0 0 1 3-6.9H47A9 9 0 0 0 56 30C56 17.9 45.3 8 32 8Z" fill="#fff" stroke="#7c3aed" strokeWidth="3" />
                <circle cx="20" cy="27" r="3" fill="#f97316" />
                <circle cx="29" cy="19" r="3" fill="#22c55e" />
                <circle cx="41" cy="21" r="3" fill="#3b82f6" />
                <circle cx="46" cy="31" r="3" fill="#ec4899" />
            </svg>
        ),
    },
]

const benefits = [
    { title: 'Unique by design', text: 'Use a different password for each account.' },
    { title: 'Quick to customize', text: 'Choose the length and characters that fit.' },
    { title: 'Easy to get started', text: 'No complicated setup before you begin.' },
]

export default function Home() {
    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
            <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-8 text-white sm:px-10 lg:px-14 lg:py-10">
                <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-violet-600/25 blur-3xl" />
                <div className="relative grid items-center gap-4 sm:grid-cols-[1.15fr_0.85fr] sm:gap-8">
                    <div className="max-w-2xl py-2">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-orange-300 sm:text-sm">Welcome to PassCraft</p>
                        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[3.5rem]">
                            Strong passwords, made simple.
                        </h1>
                        <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                            Create a unique password in a few clicks. Choose your settings, generate, and get back to what matters.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <Link to="/password" className="inline-flex items-center rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-slate-950">
                                Generate a password <span aria-hidden="true" className="ml-2">→</span>
                            </Link>
                            <Link to="/about" className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white">
                                Learn about PassCraft
                            </Link>
                        </div>
                        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
                            <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Customizable options</span>
                            <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-violet-400" /> Simple, quick workflow</span>
                        </div>
                    </div>

                    <div className="relative mx-auto flex h-56 w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-950 via-slate-900 to-slate-950 sm:h-64">
                        <div className="absolute inset-4 rounded-xl border border-white/5" />
                        <img src={heroImage} alt="Layered PassCraft illustration" className="relative h-52 w-auto drop-shadow-[0_16px_30px_rgba(124,58,237,0.3)] sm:h-60" />
                        <div className="absolute bottom-4 left-4 rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2 shadow-lg backdrop-blur">
                            <p className="text-[10px] uppercase tracking-wider text-slate-400">Your next password</p>
                            <p className="mt-0.5 font-mono text-sm tracking-[0.2em] text-emerald-300">••••••••••••</p>
                        </div>
                        <div className="absolute right-4 top-4 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">Ready to generate</div>
                    </div>
                </div>
            </section>

            <section className="py-10 sm:py-12" aria-labelledby="tools-heading">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">Explore PassCraft</p>
                        <h2 id="tools-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Tools for a safer, brighter web</h2>
                    </div>
                    <Link to="/contact" className="text-sm font-semibold text-orange-700 hover:text-orange-800">Questions? Contact us <span aria-hidden="true">→</span></Link>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                    {tools.map((tool) => (
                        <article key={tool.number} className="group flex min-h-40 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                            <div className={`flex w-32 shrink-0 items-center justify-center bg-gradient-to-br ${tool.tone} sm:w-40`}>
                                {tool.icon}
                            </div>
                            <div className="flex flex-1 flex-col items-start justify-center p-5 sm:p-6">
                                <p className="text-xs font-bold tracking-widest text-slate-400">{tool.number}</p>
                                <h3 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">{tool.title}</h3>
                                <p className="mt-1 text-sm leading-6 text-slate-600">{tool.description}</p>
                                <Link to={tool.to} className="mt-3 text-sm font-semibold text-orange-700 group-hover:text-orange-800">
                                    {tool.label} <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="grid gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:p-8">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-700">A better routine</p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Three small steps to stronger accounts.</h2>
                    <Link to="/about" className="mt-4 inline-flex text-sm font-semibold text-orange-700 hover:text-orange-800">Why unique passwords matter <span aria-hidden="true" className="ml-1">→</span></Link>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                    {benefits.map((benefit, index) => (
                        <div key={benefit.title} className="rounded-xl bg-white p-4 shadow-sm">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">{index + 1}</span>
                            <h3 className="mt-3 font-semibold text-slate-900">{benefit.title}</h3>
                            <p className="mt-1 text-sm leading-5 text-slate-600">{benefit.text}</p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}
