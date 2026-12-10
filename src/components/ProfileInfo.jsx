import React from 'react'
import UserContextProvider from '../context/UserContextProvider'
import Login from './Login'
import Profile from './Profile'

export default function ProfileInfo() {
  return (
    <UserContextProvider>
      <main className="min-h-[calc(100vh-8rem)] bg-gradient-to-b from-orange-50/70 via-white to-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <header className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-700">Account</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Profile information</h1>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Sign in to view your profile details.
            </p>
          </header>

          <div className="grid items-start gap-5 md:grid-cols-2">
            <Login />
            <Profile />
          </div>
        </div>
      </main>
    </UserContextProvider>
  )
}
