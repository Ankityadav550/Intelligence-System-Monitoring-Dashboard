import React, { useState, useEffect } from 'react'
import Chart from 'react-apexcharts'

const Piechart2 = () => {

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


    

    const series2 = [
        data.disk,
        100 - data.disk
    ]

    

    
    const options2 = {
        chart: {
            id: 'pie-chart',
            background: '#0f172a',
            foreColor: '#e2e8f0'
        },
        labels: ['Used Disk', 'Free Disk'],
        colors: ['#16a34a', '#748296']
    }
    
    


    return (
        <div className='flex flex-col items-center w-full'>
            <h3 className='text-lg font-bold text-white mb-2'>Disk Usage</h3>
            <div className='w-full max-w-[320px]'>
                <Chart
                    type="pie"
                    width="100%"
                    series={series2}
                    options={options2}
                />
            </div>
        </div>
    )
}

export default Piechart2