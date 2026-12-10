import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

export default function Profile() {
    const { user } = useContext(UserContext)

    if (!user) {
        return (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold text-slate-900">Your profile</h2>
                <div className="mt-6 flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
                        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                    </span>
                    <p className="mt-4 font-semibold text-slate-800">No profile to show yet</p>
                    <p className="mt-1 max-w-xs text-sm leading-6 text-slate-500">Sign in with your username to see your profile information here.</p>
                </div>
            </section>
        )
    }

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">Your profile</h2>
            <p className="mt-1 text-sm text-slate-600">Your current account information.</p>
            <div className="mt-6 flex items-center gap-4 rounded-xl bg-orange-50 p-5">
                <div className="flex h-16 w-16 min-w-16 flex-none items-center justify-center rounded-none bg-orange-700 text-2xl font-bold uppercase text-white">
                    {user.username?.charAt(0) || '?'}
                </div>
                <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-orange-700">Username</p>
                    <p className="mt-1 break-words text-lg font-semibold text-slate-900">{user.username}</p>
                </div>
            </div>
            <div className="mt-5 flex items-center gap-2 text-sm text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Signed in for this session
            </div>
        </section>
    )
}
