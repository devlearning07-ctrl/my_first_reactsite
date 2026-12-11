import React, { useEffect, useState } from 'react'
import { ThemeProvider } from '../context/theme'
import ThemeBtn from './ThemeBtn'
import Card from './Card'

function ThemeSwitcher() {
    const [themeMode, setThemeMode] = useState("light")

    const lightTheme = () => {
        setThemeMode("light")
    }

    const darkTheme = () => {
        setThemeMode("dark")
    }

    //actual change goes here...
    useEffect( () => {
        document.querySelector('html').classList.remove("light","dark")
        document.querySelector('html').classList.add(themeMode)
    }, [themeMode])

  return (
    <>
        <ThemeProvider value={{themeMode,lightTheme, darkTheme}}>
            <div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        <ThemeBtn/>
                    </div>

                    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 9 }, (_, index) => (
                            <Card 
                            key={index}
                            image={`https://picsum.photos/seed/card-${index + 1}/600/400`}
                            imageAlt={`Sample photo ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </ThemeProvider>    
    </>
  )
}

export default ThemeSwitcher
