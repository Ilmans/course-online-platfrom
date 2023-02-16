import React from "react";
// import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
// import { Doughnut } from "react-chartjs-2";
// ChartJS.register(ArcElement, Tooltip, Legend);
import Chart from "react-apexcharts";
function ChartStatus({ courses_count }) {
    // const data = {
    //     labels: ["Draft", "Published", "Pending", "Unpublished"],
    //     datasets: [
    //         {
    //             label: "# of courses",
    //             stroke: {
    //                 lineCap: "butt",
    //             },
    //             data: [
    //                 courses_count.draft,
    //                 courses_count.published,
    //                 courses_count.pending,
    //                 courses_count.unpublished,
    //             ],
    //             backgroundColor: [
    //                 "rgba(255, 99, 132, 0.2)",
    //                 "rgba(54, 162, 235, 0.2)",
    //                 "rgba(255, 206, 86, 0.2)",
    //                 "rgba(75, 192, 192, 0.2)",
    //             ],
    //             borderColor: [
    //                 "rgba(255, 99, 132, 1)",
    //                 "rgba(54, 162, 235, 1)",
    //                 "rgba(255, 206, 86, 1)",
    //                 "rgba(75, 192, 192, 1)",
    //             ],
    //             borderWidth: 1,
    //         },
    //     ],
    // };
  if(typeof window === undefined) {
        return null;
    }
    var options = {
        chart: {
            height: 300,
            type: "radialBar",
        },
        plotOptions: {
            radialBar: {
                //startAngle: -135,
                //endAngle: 135,
                hollow: {
                    margin: 0,
                    size: "45%",
                    background: "transparent",
                    image: undefined,
                    imageOffsetX: 0,
                    imageOffsetY: 0,
                    position: "front",
                    dropShadow: {
                        enabled: false,
                        top: 3,
                        left: 0,
                        blur: 4,
                        opacity: 0.24,
                    },
                },
                track: {
                    background: "#eeedfb",
                    strokeWidth: "50%",
                    margin: 12, // margin is in pixels
                    dropShadow: {
                        enabled: false,
                        top: -3,
                        left: 0,
                        blur: 4,
                        opacity: 0.35,
                    },
                },
                dataLabels: {
                    name: {
                        color: "#000",
                        fontSize: "14px",
                        offsetY: -5,
                    },
                    value: {
                        color: "#000",
                        fontSize: "25px",
                        offsetY: 5,
                    },
                    total: {
                        show: true,
                        label: "Total Kursus",
                        color: "#000",
                        formatter: function (w) {
                            // By default this function returns the average of all series. The below is just an example to show the use of custom formatter function
                            return courses_count.draft + courses_count.published + courses_count.pending + courses_count.unpublished;
                        },
                    },
                },
            },
        },
        stroke: {
            lineCap: "butt",
        },
        colors: ["#8932ff", "#ff6632", "#32bfff", "#32ff7e"],
        series: [
            courses_count.draft,
            courses_count.published,
            courses_count.pending,
            courses_count.unpublished,
        ],
        labels: ["Draft", "Published", "Pending", "Unpublished"],
        responsive: [
            {
                breakpoint: 1280,
                options: {
                    chart: {
                        height: 350,
                    },
                },
            },
        ],
    
}
    return (
        
        <Chart
            options={options}
            series={options.series}
            type="radialBar"
            height={300}
        />
    );
}

export default ChartStatus;
