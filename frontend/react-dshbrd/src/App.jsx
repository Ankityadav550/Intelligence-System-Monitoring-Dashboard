import React from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Sidebar from './Components/Sidebar'
import Rightside from './Components/Rightside'
import Progressbar from './Components/Progressbar'
// import 

const App = () => {
  return (
    <div className='bg-slate-950 min-h-screen'>
      {/* <h1>Welcome to the React Dashboard!</h1> */}
      <Navbar />
    
      <Sidebar />
      <Rightside />
      <Progressbar />
      {/* <Barchart /> */}

      
    </div>
  )
}

export default App