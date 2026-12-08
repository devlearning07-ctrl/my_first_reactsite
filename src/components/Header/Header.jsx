import React from "react";
import {Link, NavLink} from 'react-router-dom'

export default function Header() {
    return (
        <header className="shadow sticky z-50 top-0">
            <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
                    <Link to="/" className="flex items-center">
                        <svg className="mr-3 h-11 w-11 shrink-0" viewBox="0 0 48 48" role="img" aria-label="PassCraft logo">
                            <rect width="48" height="48" rx="14" fill="#c2410c" />
                            <path d="M16 21v-4a8 8 0 0 1 16 0v4m-18 0h20v16H14z" fill="none" stroke="white" strokeWidth="3" strokeLinejoin="round" />
                            <circle cx="24" cy="28" r="2" fill="white" />
                            <path d="M24 30v3" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                        </svg>
                        <span className="text-xl font-bold tracking-tight text-gray-900">PassCraft</span>
                    </Link>
                    <div className="flex items-center lg:order-2">
                        <Link
                            to="#"
                            className="text-gray-800 hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
                        >
                            Log in
                        </Link>
                        <Link
                            to="#"
                            className="text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
                        >
                            Get started
                        </Link>
                    </div>
                    <div
                        className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
                        id="mobile-menu-2"
                    >
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                            <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                `block py-2 pr-4 pl-3 duration-200 border-b ${
                                isActive ? "text-orange-700" : "text-gray-700"
                                } border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                            }
                            >
                            Home
                            </NavLink>
                            <NavLink
                            to="/password"
                            className={({ isActive }) =>
                                `block py-2 pr-4 pl-3 duration-200 border-b ${
                                isActive ? "text-orange-700" : "text-gray-700"
                                } border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                            }
                            >
                            Password Generator
                            </NavLink>
                            <NavLink
                            to="/bgchange"
                            className={({ isActive }) =>
                                `block py-2 pr-4 pl-3 duration-200 border-b ${
                                isActive ? "text-orange-700" : "text-gray-700"
                                } border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                            }
                            >
                            BG Change
                            </NavLink>
                            <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                `block py-2 pr-4 pl-3 duration-200 border-b ${
                                isActive ? "text-orange-700" : "text-gray-700"
                                } border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                            }
                            >
                            About
                            </NavLink>
                            <NavLink
                            to="/contact"
                            className={({ isActive }) =>
                                `block py-2 pr-4 pl-3 duration-200 border-b ${
                                isActive ? "text-orange-700" : "text-gray-700"
                                } border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
                            }
                            >
                            Contact
                            </NavLink>                                                         
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}
