"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import AdminCard from "@/components/admin/AdminCard";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

// Chart.js draws on a canvas, so it can't read CSS variables. These mirror the
// design tokens in app/globals.css.
const INK = "#242321";
const MUTED = "#77736D";
const GOLD = "#A68B64";
const LINE = "#EAE6DF";

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: INK,
      padding: 10,
      cornerRadius: 2,
      titleColor: "#fff",
      bodyColor: "#fff",
      displayColors: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: { color: LINE },
      border: { display: false },
      ticks: { color: MUTED, font: { size: 12 } },
    },
    x: {
      grid: { display: false },
      ticks: { color: MUTED, font: { size: 12 }, maxRotation: 45, autoSkip: true, maxTicksLimit: 8 },
    },
  },
};

/** Revenue over time, from the /api/orders/sales-overview response rows. */
export default function SalesChart({ sales }) {
  const data = sales && {
    labels: sales.map((d) => d._id),
    datasets: [
      {
        label: "Sales revenue",
        data: sales.map((d) => d.totalSales),
        borderColor: GOLD,
        backgroundColor: "rgba(166, 139, 100, 0.12)",
        tension: 0.3,
        fill: true,
        pointRadius: 3,
        pointHoverRadius: 5,
        pointBackgroundColor: GOLD,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
    ],
  };

  return (
    <AdminCard aria-labelledby="sales-heading">
      <div className="mb-6 flex flex-col gap-1">
        <h2 id="sales-heading" className="heading-6">
          Sales
        </h2>
        <p className="body-6 text-muted">Revenue over time</p>
      </div>
      <div className="h-56 md:h-80" role="img" aria-label="Line chart of sales revenue over time">
        {data && <Line data={data} options={options} />}
      </div>
    </AdminCard>
  );
}
