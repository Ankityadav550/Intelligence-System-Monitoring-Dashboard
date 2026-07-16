import React, { useEffect, useState } from 'react'
import Axios from "axios"

const Rightside = () => {

    const [uptime, setUptime] = useState(0)

    const [danger, setDanger] = useState(false)

    const [status, setStatus] = useState({
        cpu: 0,
        memory: 0,
        disk: 0
    })


    // Uptime Timer
    useEffect(() => {

        const startTime = Date.now()

        const interval = setInterval(() => {

            const seconds = Math.floor(
                (Date.now() - startTime) / 1000
            )

            setUptime(seconds)

        }, 1000)

        return () => clearInterval(interval)

    }, [])



    // API Call Every 5 Seconds
    useEffect(() => {

        const fetchStatus = () => {

            Axios.get("http://127.0.0.1:8000/status")

                .then((res) => {

                    console.log(res.data)

                    setStatus({
                        cpu: res.data.cpu,
                        memory: res.data.memory,
                        disk: res.data.disk
                    })

                })

                .catch((err) => {
                    console.log(err)
                })
        }

        // Initial fetch
        fetchStatus()

        // Repeat every 5 sec
        const interval = setInterval(fetchStatus, 5000)

        return () => clearInterval(interval)

    }, [])



    // CPU Danger Detection
    useEffect(() => {

        if (status.cpu > 80) {

            setDanger(true)

        }
        else {

            setDanger(false)

        }

    }, [status.cpu])



    // Convert seconds to hh:mm:ss
    const formatTime = (seconds) => {

        const hrs = String(
            Math.floor(seconds / 3600)
        ).padStart(2, '0')

        const mins = String(
            Math.floor((seconds % 3600) / 60)
        ).padStart(2, '0')

        const secs = String(
            seconds % 60
        ).padStart(2, '0')

        return `${hrs}:${mins}:${secs}`
    }



    return (

        <>

            {/* Flash Screen Effect */}
            {
                danger && (
                    <div className='fixed inset-0 bg-red-600/40 animate-pulse pointer-events-none z-50'></div>
                )
            }

            <div className='fixed right-0 top-40 h-screen w-64 bg-slate-950 text-white p-5 overflow-y-auto'>


                {/* Uptime Box */}
                <div className='bg-gradient-to-br from-black to-blue-600 min-h-[210px] mb-4 text-2xl font-serif flex flex-col items-center justify-center rounded-xl border-2 border-blue-400 shadow-lg'>

                    <svg
                        className='w-12 h-12 mb-4 text-blue-200'
                        fill='currentColor'
                        viewBox='0 0 20 20'
                    >
                        <path
                            fillRule='evenodd'
                            d='M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z'
                            clipRule='evenodd'
                        />
                    </svg>

                    <h1 className='mb-4 text-xl'>
                        Total Uptime
                    </h1>

                    <p className='text-4xl font-bold'>
                        {formatTime(uptime)}
                    </p>

                    <p className='text-xs text-blue-100 mt-3'>
                        System is running smoothly
                    </p>

                </div>



                {/* Alert Box */}
                <div className={`

                    min-h-[450px]
                    mb-4
                    text-2xl
                    font-serif
                    pt-5
                    px-6
                    rounded-xl
                    border-2
                    shadow-lg
                    transition-all
                    duration-500

                    ${danger
                        ? 'bg-gradient-to-br from-red-950 to-red-700 border-red-300 animate-pulse'
                        : 'bg-gradient-to-br from-slate-900 to-red-900 border-red-500'
                    }

                `}>


                    {/* Alert Heading */}
                    <div className='flex items-center mb-6'>

                        <svg
                            className={`w-8 h-8 mr-3 text-red-300 ${danger ? 'animate-bounce' : ''}`}
                            fill='currentColor'
                            viewBox='0 0 20 20'
                        >
                            <path
                                fillRule='evenodd'
                                d='M13.477 14.89A6 6 0 015.11 2.223a6 6 0 008.367 8.667h.001m0 0a6.001 6.001 0 001.185-8.667 6 6 0 00-8.367 8.667h.001z'
                                clipRule='evenodd'
                            />
                        </svg>

                        <h1>
                            Alert Mode:
                        </h1>

                    </div>



                    {/* CPU */}
                    <div className='bg-red-950/50 p-4 rounded-lg mb-4 border-l-4 border-red-400'>

                        <p className='text-lg font-semibold mb-2'>
                            CPU:
                        </p>

                        <p className='text-3xl font-bold text-red-300'>
                            {status.cpu}%
                        </p>

                    </div>



                    {/* Disk */}
                    <div className='bg-red-950/50 p-4 rounded-lg mb-4 border-l-4 border-red-400'>

                        <p className='text-lg font-semibold mb-2'>
                            Disk:
                        </p>

                        <p className='text-3xl font-bold text-red-300'>
                            {status.disk}%
                        </p>

                    </div>



                    {/* Memory */}
                    <div className='bg-red-950/50 p-4 rounded-lg border-l-4 border-red-400'>

                        <p className='text-lg font-semibold mb-2'>
                            Memory:
                        </p>

                        <p className='text-3xl font-bold text-red-300'>
                            {status.memory}%
                        </p>

                    </div>



                    {/* Status Indicator */}
                    <div className={`

                        mt-6
                        p-3
                        rounded-lg
                        border
                        text-center
                        mb-8

                        ${danger
                            ? 'bg-red-900/40 border-red-400'
                            : 'bg-green-900/30 border-green-500'
                        }

                    `}>

                        <p className={`

                            text-sm
                            font-semibold

                            ${danger
                                ? 'text-red-300'
                                : 'text-green-300'
                            }

                        `}>

                            {
                                danger
                                    ? '● Critical CPU Usage'
                                    : '● Normal'
                            }

                        </p>

                    </div>

                </div>

            </div>

        </>

    )
}

export default Rightside