import { Link } from 'react-router-dom'
import heroImage from '../../assets/hero.png'

const features = [
  {
    number: '01',
    title: 'Make every password stronger',
    description:
      'Create a fresh password with a mix of characters, then adjust the length and options to suit the account you are protecting.',
  },
  {
    number: '02',
    title: 'Keep the process simple',
    description:
      'PassCraft puts useful security tools in one clear place, so you can spend less time thinking up passwords and more time getting things done.',
  },
  {
    number: '03',
    title: 'Make it your own',
    description:
      'Explore the password generator and the small interactive tools around the site, all designed to be quick to use and easy to understand.',
  },
]

export default function About() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <section className="relative isolate overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white shadow-xl sm:px-10 lg:px-16 lg:py-16">
        <div className="absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-violet-600/30 blur-3xl" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">
              A little about PassCraft
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Better passwords, without the hassle.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              PassCraft is a simple place to create stronger passwords and explore practical browser tools. We believe good security should feel approachable, not like another chore.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/password"
                className="inline-flex items-center rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                Try the password generator
                <span aria-hidden="true" className="ml-2">→</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/70"
              >
                Get in touch
              </Link>
            </div>
          </div>
          <div className="relative mx-auto flex min-h-64 w-full max-w-md items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-950 via-slate-900 to-slate-950 p-8">
            <div className="absolute inset-4 rounded-xl border border-white/5" />
            <img
              src={heroImage}
              alt="Layered geometric illustration representing PassCraft tools"
              className="relative w-56 drop-shadow-[0_20px_35px_rgba(124,58,237,0.28)] sm:w-64"
            />
            <span className="absolute bottom-5 right-5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-slate-300">
              Simple tools. Stronger habits.
            </span>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="why-passcraft">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-700">What we’re here for</p>
          <h2 id="why-passcraft" className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Security tools that feel easy to use.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Reusing passwords can put more than one account at risk. PassCraft helps you make a unique password when you need one, with a straightforward interface that keeps the focus on the task.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.number} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-sm font-bold text-orange-700">
                {feature.number}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6 rounded-2xl bg-orange-50 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Ready to create a stronger password?</h2>
          <p className="mt-2 max-w-2xl leading-7 text-slate-600">
            Open the generator, choose the options you need, and create a password in a few clicks.
          </p>
        </div>
        <Link
          to="/password"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-orange-700 px-5 py-3 font-semibold text-white transition hover:bg-orange-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
        >
          Get started <span aria-hidden="true" className="ml-2">→</span>
        </Link>
      </section>
    </main>
  )
}
