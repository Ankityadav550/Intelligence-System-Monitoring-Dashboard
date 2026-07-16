import React, { useState, useEffect } from 'react'
import Chart from 'react-apexcharts'

const Piechart = () => {

    const [data, setData] = useState({
        cpu: 0,
        disk: 0,
        memory: 0
    })

    useEffect(() => {

        const fetchData = async () => {

            const response = await fetch("http://127.0.0.1:8000/status")
            const result = await response.json()

            setData({
                cpu: result.cpu,
                disk: result.disk,
                memory: result.memory
            })
        }

        fetchData()

        const interval = setInterval(() => {
            fetchData()
        }, 5000)

        return () => clearInterval(interval)

    }, [])


    // CPU used vs free
    const series1 = [
        data.cpu,
        100 - data.cpu
    ]

    const options1 = {
        chart: {
            id: 'pie-chart',
            background: '#0f172a',
            foreColor: '#e2e8f0'
        },
        labels: ['Used CPU', 'Free CPU'],
        colors: ['#2563eb', '#748296']
    }
   
    


    return (
        <div className='flex flex-col items-center w-full'>
            <h3 className='text-lg font-bold text-white mb-2'>CPU Usage</h3>
            <div className='w-full max-w-[320px]'>
                <Chart
                    type="pie"
                    width="100%"
                    series={series1}
                    options={options1}
                />
            </div>
        </div>
    )
}

export default Piechart