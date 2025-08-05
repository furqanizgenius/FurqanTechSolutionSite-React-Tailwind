import React from 'react'
import { NavLink } from 'react-router-dom'

const Main = () => {
    return (
        <div className='sticky top-0 bg-white z-20'>
            {/* <nav>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/Login">Login</NavLink></li>
                <li><NavLink to="/About">About Us</NavLink></li>
            </nav> */}
            <header className="text-gray-600 body-font">
                <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
                    <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full" viewBox="0 0 24 24">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                        </svg>
                        <span className="ml-3 text-xl">FurqanTech Solutions &lt;/&gt; </span>
                    </a>
                    <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
                        
                        <NavLink to="/" className="mr-5 hover:text-gray-900">Home</NavLink>
                        <NavLink to="/marketplace" className="mr-5 hover:text-gray-900">Marketplace</NavLink>
                        <NavLink to="/consultancy" className="mr-5 hover:text-gray-900">Consultancy</NavLink>
                        <NavLink to="/ourteam" className="mr-5 hover:text-gray-900">Our Team</NavLink>
                        <NavLink to="/about" className="mr-5 hover:text-gray-900">About Us</NavLink>
                        <NavLink to="/contact" className="mr-5 hover:text-gray-900">Contact Us</NavLink>
                        <NavLink to="/login" className="mr-5 hover:text-gray-900">Login</NavLink>
                    </nav>
                </div>
            </header>
        </div>
    )
}

export default Main