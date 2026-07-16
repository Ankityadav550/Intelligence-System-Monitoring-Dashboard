import React, { useEffect } from 'react'
import '../App.css'
import Axios from "axios"

const Navbar = () => {

    

    return (
        <div className='fixed top-0 left-0 right-0 z-50 w-full bg-gradient-to-r from-blue-900 to-blue-800 min-h-40 flex items-center justify-center text-white text-6xl font-serif shadow-lg border-b-4 border-blue-500'>
            {/* fixed top-0 left-0 right-0 z-50 bg-blue-900 h-40 */}
            <svg className='w-16 h-16 mr-6 text-blue-300' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' />
            </svg>
            <h1>Monitoring Dashboard</h1>
        </div>
    )
}

export default Navbar