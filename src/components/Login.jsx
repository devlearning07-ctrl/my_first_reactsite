import React, {useState, useContext}from 'react'
import UserContextProvider from '../context/UserContextProvider'
import UserContext from '../context/UserContext'

export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const {setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({username,password})
    }
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
            </span>
            <h2 className="mt-4 text-xl font-bold text-slate-900">Sign in</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">Enter your details to view your profile.</p>
        </div>
        <div className="space-y-4">
            <div>
                <label htmlFor="profile-username" className="mb-1.5 block text-sm font-medium text-slate-700">Username</label>
                <input
                    id="profile-username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
            </div>
            <div>
                <label htmlFor="profile-password" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
                <input
                    id="profile-password"
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
            </div>
            <button
                onClick={handleSubmit}
                className="w-full rounded-lg bg-orange-700 px-4 py-3 font-semibold text-white transition hover:bg-orange-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            >
                View profile
            </button>
        </div>
    </section>
  )
}
