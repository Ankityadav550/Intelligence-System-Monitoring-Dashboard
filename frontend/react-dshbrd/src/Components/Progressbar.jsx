import React from 'react'
import Barchart from './Charts/Barchart'
import Piechart from './Charts/Piechart1'
import Piechart2 from './Charts/Piechart2'
import Piechart3 from './Charts/Piechart3'
import Linechart from './Charts/Linechart'

const Progressbar = () => {
  return (
    // <div></div>
    // //   <div className='bg-gray-500 border-6 border-gray-900 ml-64  mt-40 h-150 mr-64 flex justify-center item-center pt-15'><Barchart/></div>
      
    // //   <div className='bg-gray-500 border-6 border-gray-900 ml-64  mt-40 h-150 mr-64 flex justify-center item-center pt-15'></div>
      
      
    // //   <div className='bg-gray-500 border-6 border-gray-900 ml-64  mt-40 h-150 mr-64 flex justify-center item-center pt-15'></div>
    // // </div>

    <div className='min-h-screen pb-10 pt-10'>
       <div className='bg-slate-900 border-4 border-slate-700 ml-64 mt-40 mr-64 flex justify-center items-center p-4 rounded-lg shadow-lg hover:shadow-slate-800/50 transition-shadow'>
         <div className='w-full'><Barchart/></div>
       </div>

       <div className='bg-slate-900 border-4 border-slate-700 ml-64 mt-8 mr-64 flex flex-wrap justify-center items-center gap-6 p-6 rounded-lg shadow-lg'>
          <div className='flex-1 min-w-[280px] max-w-[320px] flex flex-col justify-center items-center' ><Piechart/></div>
          <div className='flex-1 min-w-[280px] max-w-[320px] flex flex-col justify-center items-center' > <Piechart2 /></div>
          <div className='flex-1 min-w-[280px] max-w-[320px] flex flex-col justify-center items-center' ><Piechart3 /></div>
       </div>
      
      <div className='bg-slate-900 border-4 border-slate-700 ml-64 mt-8 mr-64 mb-8 flex justify-center items-center p-4 rounded-lg shadow-lg'>
        <div className='w-full'><Linechart/></div>
      </div>
    </div>


  )
}

export default Progressbar