import React from "react";
import Chart from "react-apexcharts";
import { __ } from "../../Libs/Lang";
function GrafikDashboard({ grafik }) {
    const {
        total_students,
        total_orders,
        total_income,
        course_avg_rating,
        course_reviews,
        ins_reviews,
        ins_avg_rating,
    } = grafik;
  if (typeof window === undefined) {
    return null;
  }

    const convertarrayfrombackendtodatagraph = (array) => {
        let newarray = [];
        for (let i = 1; i <= 12; i++) {
            newarray.push(array[i]);
        }
        return newarray;
    };
    var options1 = {
        chart: {
            type: "line",
            height: 340,
            sparkline: {
                enabled: false,
            },
        },
        dataLabels: {
            enabled: false,
        },
        fill: {
            type: "gradient",
            gradient: {
                shade: "light",
                gradientToColors: ["#8f50ff"],
                shadeIntensity: 1,
                type: "vertical",
                opacityFrom: 1,
                opacityTo: 1,
                stops: [0, 100, 100, 100],
            },
        },
        colors: ["#8932ff", "#B9F3E4", "#FFB9E4", "#FFB9B9", "#B9B9FF", "#B9FFB9"],
        series: [
            {
                name: __("Transaksi"),
                data: convertarrayfrombackendtodatagraph(total_orders),
            },
            {
                name: __("Kursus Review"),
                data: convertarrayfrombackendtodatagraph(course_reviews),
            },
            {
                name: __("Instructor Review"),
                data: convertarrayfrombackendtodatagraph(ins_reviews),
            },
          
            {
                name: __("Rating Kursus"),
                data: convertarrayfrombackendtodatagraph(course_avg_rating),
            },
            {
                name: __("Rating Instructor"),
                data: convertarrayfrombackendtodatagraph(ins_avg_rating),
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
        plotOptions: {
            bar: {
                columnWidth: "20%",
                //endingShape: 'rounded',
                dataLabels: {
                    position: "top", // top, center, bottom
                },
            },
        },
        grid: {
            show: true,
            borderColor: "rgba(66, 59, 116, 0.15)",
        },
        stroke: {
            width: 3.5,
            curve: "smooth",
            dashArray: [0],
        },
        tooltip: {
            theme: "dark",
            x: {
                show: false,
            },
        },
    };
    return <Chart options={options1} series={options1.series} type="line" />;
}

export default GrafikDashboard;
