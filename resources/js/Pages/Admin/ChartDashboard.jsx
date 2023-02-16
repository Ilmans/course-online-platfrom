import React from "react";

import Chart from "react-apexcharts";
function ChartDashboard({ grafiktransactions }) {
    const { trx_count, trx_total, income } = grafiktransactions;

    if(typeof window === undefined) {
        return null;
    }
   
        var options = {
            chart: {
                height: 350,
                type: "area",
                stacked: false,
                foreColor: "#4e4e4e",
                toolbar: {
                    show: false,
                },
                dropShadow: {
                    enabled: false,
                    opacity: 0.1,
                    blur: 3,
                    left: -7,
                    top: 22,
                },
            },
            plotOptions: {
                bar: {
                    columnWidth: "30%",
                    endingShape: "rounded",
                    dataLabels: {
                        position: "top", // top, center, bottom
                    },
                },
            },
            dataLabels: {
                enabled: false,
                formatter: function (val) {
                    return parseInt(val);
                },
                offsetY: -20,
                style: {
                    fontSize: "14px",
                    colors: ["#304758"],
                },
            },
            stroke: {
                show: true,
                width: [4, 4],
                dashArray: [0, 3],
                curve: "smooth",
                // colors: ['transparent']
            },
            grid: {
                show: true,
                borderColor: "rgba(0, 0, 0, 0.10)",
            },
            series: [
                {
                    name: "Total Transaksi",
                    type: "line",
                    data: [
                        trx_count[1],
                        trx_count[2],
                        trx_count[3],
                        trx_count[4],
                        trx_count[5],
                        trx_count[6],
                        trx_count[7],
                        trx_count[8],
                        trx_count[9],
                        trx_count[10],
                        trx_count[11],
                        trx_count[12],
                    ],
                },
                {
                    name: "Total Transaksi (Rp)",
                    type: "area",
                    data: [
                        trx_total[1],
                        trx_total[2],
                        trx_total[3],
                        trx_total[4],
                        trx_total[5],
                        trx_total[6],
                        trx_total[7],
                        trx_total[8],
                        trx_total[9],
                        trx_total[10],
                        trx_total[11],
                        trx_total[12],
                    ],
                },
                {
                    name: "Total Pendapatan (Rp)",
                    type: "area",
                    data: [
                        income[1],
                        income[2],
                        income[3],
                        income[4],
                        income[5],
                        income[6],
                        income[7],
                        income[8],
                        income[9],
                        income[10],
                        income[11],
                        income[12],
                    ],
                },
            ],
            xaxis: {
                categories: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                ],
            },
            colors: ["#02ba5a", "#e72e7a", "#f1b44c"],
            tooltip: {
                theme: "dark",
                y: {
                    formatter: function (val) {
                        return " " + val;
                    },
                },
            },
            responsive: [
                {
                    breakpoint: 480,
                    options: {
                        chart: {
                            height: 330,
                            stacked: true,
                        },
                        legend: {
                            show: !0,
                            position: "bottom",
                            horizontalAlign: "center",
                            offsetX: -20,
                            fontSize: "10px",
                            markers: {
                                radius: 50,
                                width: 10,
                                height: 10,
                            },
                        },
                        plotOptions: {
                            bar: {
                                columnWidth: "30%",
                            },
                        },
                    },
                },
            ],
        };
    
    return <Chart options={options} series={options.series} />;
}

export default ChartDashboard;
