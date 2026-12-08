import {React,useState,useCallback,useEffect, useRef} from 'react'

export default function Passgen() {
  const [length, setLength] = useState(8)
  const [numberAllowed,setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("");

  //useRef Hook

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(()=>{

    let pass =""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += " !@#$%^&*—_+=[]{}~"

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random()* str.length +1)
      pass += str.charAt(char)

      setPassword(pass)
      
    }

  },[length,numberAllowed,charAllowed,setPassword])

  const copyPassToClipboard= useCallback(()=>{
    passwordRef.current?.select();
    //passwordRef.current?.setSelectionRange(0,8)
    window.navigator.clipboard.writeText(password)

  },[password])

  useEffect(()=>{
    passwordGenerator();

  },[length,numberAllowed,charAllowed,passwordGenerator])

  return (
    <main className="relative flex min-h-[700px] items-center justify-center bg-white px-4 sm:px-0">
        <div className="mx-auto w-full max-w-6xl sm:px-6 lg:px-8">
        <div className="mt-8 grid grid-cols-1 overflow-hidden md:grid-cols-2">
            <section className="mr-0 bg-gray-100 p-6 sm:rounded-lg md:mr-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-800 sm:text-4xl">
                    Create a stronger password
                </h1>
                <p className="mt-2 text-lg font-medium text-gray-600 sm:text-xl">
                    Generate a password that’s easier to customize and harder to guess.
                </p>
                <p className="mt-8 text-gray-600">
                    Set the length, choose whether to add numbers or special characters, and copy your new password when it’s ready.
                </p>
            </section>

            <section aria-label="Password generator" className="flex flex-col justify-center p-6">
            <div className="mb-5">
                <p className="text-lg font-semibold text-gray-800">Your password</p>
                <p className="mt-1 text-gray-600">Adjust the options below to make a new one.</p>
            </div>
            <div className="mb-4 flex overflow-hidden rounded-lg border border-gray-400 focus-within:border-orange-500 focus-within:ring-1 focus-within:ring-orange-500">
                <input
                type="text"
                value={password}
                className="w-full min-w-0 bg-white px-3 py-3 font-mono font-semibold text-gray-800 outline-none"
                placeholder="Password"
                readOnly
                ref={passwordRef}
                />
                <button
                onClick={copyPassToClipboard}
                className='shrink-0 bg-orange-700 px-5 font-bold text-white transition duration-300 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-300'
                >copy</button>
            </div>
            <div className="flex flex-wrap items-center gap-3 rounded-lg bg-gray-100 p-4 text-gray-700">
            <input
                type="range"
                min={6}
                max={15}
                value={length}
                className='w-full cursor-pointer accent-orange-700 sm:flex-1'
                onChange={(e) => {setLength(e.target.value)}}
            />
            <label className="min-w-24 text-sm font-semibold">Length: {length}</label>
            </div>
            <div className="mt-4 flex flex-wrap gap-5 text-sm font-medium text-gray-700">
            <label className="flex cursor-pointer items-center gap-2">
            <input
                type="checkbox"
                defaultChecked={numberAllowed}
                id='numberInput'
                className="h-4 w-4 accent-orange-700"
                onChange={() => {
                setNumberAllowed((prev)=> !prev);
                }}
            />
            Numbers
            </label>
            <label className="flex cursor-pointer items-center gap-2">
            <input
                type="checkbox"
                defaultChecked={charAllowed}
                id='numberInput'
                className="h-4 w-4 accent-orange-700"
                onChange={() => {
                setCharAllowed((prev)=> !prev);
                }}
            />
            Characters
            </label>
            </div>
            </section>
        </div>
        </div>
    </main>
  )
}
