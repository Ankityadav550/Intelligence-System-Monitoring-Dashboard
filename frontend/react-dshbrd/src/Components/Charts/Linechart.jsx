import React, { useEffect, useState } from 'react'
import Chart from 'react-apexcharts'

const Linechart = () => {

    const [logs, setLogs] = useState([])

    useEffect(() => {

        const fetchData = async () => {

            const response = await fetch("http://127.0.0.1:8000/logs")

            const result = await response.json()

            setLogs(result)
        }

        fetchData()

        const interval = setInterval(() => {
            fetchData()
        }, 5000)

        return () => clearInterval(interval)

    }, [])


    const series = [
        {
            name: "CPU",
            data: logs.map((item) => item.cpu)
        },

        {
            name: "Memory",
            data: logs.map((item) => item.memory)
        },

        {
            name: "Disk",
            data: logs.map((item) => item.disk)
        }
    ]


    const options = {

        chart: {
            id: "monitoring-chart",
            background: '#0f172a',
            foreColor: '#e2e8f0'
        },

        xaxis: {
            categories: logs.map((item) => item.timestamp),

            title: {
                text: "Time"
            }
        },

        yaxis: {
            title: {
                text: "Usage %"
            },

            min: 0,
            max: 100
        },

        stroke: {
            curve: "smooth",
            width: 5
        },

        dataLabels: {
            enabled: false
        },

        legend: {
            position: "top"
        },

        colors: ['#2563eb', '#ea580c', '#16a34a']
    }


    return (
        <div className='w-full p-4 flex flex-col items-center'>
            <h1 className='text-2xl font-bold text-center mb-4 text-white '>System Monitoring Trend</h1>
            <div className='w-full max-w-[1000px]'>
                <Chart
                    type="line"
                    height={400}
                    width="100%"
                    series={series}
                    options={options}
                />
            </div>
        </div>
    )
}

export default Linechart