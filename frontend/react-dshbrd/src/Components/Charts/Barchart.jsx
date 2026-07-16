import React, { useEffect, useState } from 'react'
import Chart from 'react-apexcharts'

const Barchart = () => {

    // State
    const [chartData, setChartData] = useState({
        cpu: 0,
        disk: 0,
        memory: 0
    })

    // Fetch API
    useEffect(() => {

        const fetchData = async () => {

            try {

                const response = await fetch("http://127.0.0.1:8000/status")

                const result = await response.json()

                console.log(result)

                setChartData({
                    cpu: result.cpu,
                    disk: result.disk,
                    memory: result.memory
                })

            } catch (error) {

                console.log("Error fetching data:", error)

            }
        }

        // First API Call
        fetchData()

        // Update every 5 sec
        const interval = setInterval(() => {
            fetchData()
        }, 5000)

        // Cleanup
        return () => clearInterval(interval)

    }, [])


    // Chart Data
    const series = [
        {
            name: 'Monitoring',
            data: [
                chartData.cpu,
                chartData.disk,
                chartData.memory
            ]
        }
    ]


    // Chart Options
    const options = {
        chart: {
            id: 'basic-bar',
            background: '#0f172a',
            foreColor: '#e2e2e2'
        },

        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 6
            }
        },

        xaxis: {
            categories: ['CPU','Disk','Memory']
        },

        title: {
            text: 'Monitoring Metrics (Current)',
            align: 'center',
            style: {
                fontSize: '30px',
                fontWeight: 'bold',
                color: '#ffffff'
            }
        },

        dataLabels: {
            enabled: true
        },

        colors: ['#012592', '#199b49', '#ea580c']
    }


    return (
        <div className='w-full flex justify-center p-4'>
            <div className='w-full max-w-[800px]'>
                <Chart
                    type="bar"
                    width="100%"
                    height={400}
                    series={series}
                    options={options}
                />
            </div>
        </div>
    )
}

export default Barchart