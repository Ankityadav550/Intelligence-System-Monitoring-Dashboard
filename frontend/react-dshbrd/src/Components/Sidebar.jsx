import React from 'react'
import '../App.css'

const Sidebar = () => {
  return (
    <div className='fixed top-40 h-screen w-64 bg-slate-950 text-white p-5 overflow-y-auto '>
      {/* CPU Box */}
      <div className='bg-gradient-to-br from-black-800 to-blue-600 min-h-56 mb-10 text-2xl font-serif p-6 rounded-xl border-2 border-blue-400 shadow-lg hover:shadow-blue-500/50 transition-shadow'>
        <div className='flex items-center mb-4'>
          <svg className='w-10 h-10 mr-3 text-blue-200' fill='currentColor' viewBox='0 0 20 20'>
            <path d='M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z' />
          </svg>
          <p className='text-xl'>Total CPU</p>
        </div>
        <p className='text-4xl font-bold mb-2'>8 cores</p>
        <p className='text-sm text-blue-100'>100% Capacity</p>
      </div>
      
      {/* Disk Box */}
      <div className='bg-gradient-to-br from-blaack-600 to-green-700 min-h-56 mb-10 text-2xl font-serif p-6 rounded-xl border-2 border-green-400 shadow-lg hover:shadow-green-500/50 transition-shadow'>
        <div className='flex items-center mb-4'>
          <svg className='w-10 h-10 mr-3 text-green-200' fill='currentColor' viewBox='0 0 20 20'>
            <path d='M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z' />
          </svg>
          <p className='text-xl'>Total Disk</p>
        </div>
        <p className='text-4xl font-bold mb-2'>512 GB</p>
        <p className='text-sm text-green-100'>100% Capacity</p>
      </div>
      
      {/* Memory Box */}
      <div className='bg-gradient-to-br from-black-600 to-orange-700 min-h-56 mb-4 text-2xl font-serif p-6 rounded-xl border-2 border-orange-400 shadow-lg hover:shadow-orange-500/50 transition-shadow'>
        <div className='flex items-center mb-4'>
          <svg className='w-10 h-10 mr-3 text-orange-200' fill='currentColor' viewBox='0 0 20 20'>
            <path d='M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z' />
          </svg>
          <p className='text-xl'>Total Memory</p>
        </div>
        <p className='text-4xl font-bold mb-2'>8 GB</p>
        <p className='text-sm text-orange-100'>100% Capacity</p>
      </div>
      
    </div>
  )
}

export default Sidebar