import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
} from "chart.js";
import { Doughnut, Line } from "react-chartjs-2";

import { listTransactionsAPI } from "../../services/transactions/transactionService";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler
);

const TransactionChart = () => {
  const [chartType, setChartType] = useState("doughnut");
  const [lineChartFilter, setLineChartFilter] = useState("expense");

  const {
    data: transactions,
    isError,
    isLoading,
    isFetched,
    error,
    refetch,
  } = useQuery({
    queryFn: listTransactionsAPI,
    queryKey: ["list-transactions"],
  });

  //! calculate total income and expense
  const totals = transactions?.reduce(
    (acc, transaction) => {
      if (transaction?.type === "income") {
        acc.income += transaction?.amount;
      } else {
        acc.expense += transaction?.amount;
      }
      return acc;
    },
    { income: 0, expense: 0 }
  );

  //! Data structure for the doughnut chart
  const doughnutData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        label: "Transactions",
        data: [totals?.income, totals?.expense],
        backgroundColor: ["#36A2EB", "#FF6384"],
        borderColor: ["#36A2EB", "#FF6384"],
        borderWith: 1,
        hoverOffset: 4,
      },
    ],
  };

  const doughnutOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 25,
          boxWidth: 12,
          font: {
            size: 14,
          },
        },
      },
      title: {
        display: true,
        text: "Income vs Expense",
        font: {
          size: 18,
          weight: "bold",
        },
        padding: {
          top: 10,
          bottom: 30,
        },
      },
    },
    cutout: "70%",
  };

  //! Data structure for the line chart (expense vs income over date and time)
  const sortedTransactions = transactions
    ?.sort(
      (a, b) =>
        new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
    )
    .slice(-30); // Get last 30 transactions

  //! Filter transactions based on selected filter
  const filteredTransactions = sortedTransactions?.filter(
    (transaction) => transaction?.type === lineChartFilter
  );

  const lineData = {
    labels: filteredTransactions?.map((transaction) => {
      const date = new Date(transaction.createdAt);
      return date.toLocaleDateString() + " " + date.toLocaleTimeString();
    }),
    datasets: [
      lineChartFilter === "expense"
        ? {
            label: "Expense",
            data: filteredTransactions?.map((transaction) => {
              return transaction?.amount;
            }),
            borderColor: "#FF6384",
            backgroundColor: "rgba(255, 99, 132, 0.1)",
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: "#FF6384",
            pointBorderColor: "#fff",
            pointBorderWidth: 2,
          }
        : {
            label: "Income",
            data: filteredTransactions?.map((transaction) => {
              return transaction?.amount;
            }),
            borderColor: "#36A2EB",
            backgroundColor: "rgba(54, 162, 235, 0.1)",
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: "#36A2EB",
            pointBorderColor: "#fff",
            pointBorderWidth: 2,
          },
    ],
  };

  const lineOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 25,
          boxWidth: 12,
          font: {
            size: 14,
          },
        },
      },
      title: {
        display: true,
        text: `${lineChartFilter === "expense" ? "Expense" : "Income"} Over Time`,
        font: {
          size: 18,
          weight: "bold",
        },
        padding: {
          top: 10,
          bottom: 30,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          font: {
            size: 12,
          },
        },
      },
      x: {
        ticks: {
          maxTicksLimit: 8,
          font: {
            size: 11,
          },
        },
      },
    },
  };

  return (
    <div className="my-8 p-6 bg-white rounded-lg shadow-xl border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Transaction Overview</h1>
        <div className="flex gap-3">
          {chartType === "line" && (
            <div className="flex gap-2">
              <button
                onClick={() => setLineChartFilter("expense")}
                className={`px-4 py-2 rounded-lg transition duration-200 font-semibold ${
                  lineChartFilter === "expense"
                    ? "bg-red-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Expense
              </button>
              <button
                onClick={() => setLineChartFilter("income")}
                className={`px-4 py-2 rounded-lg transition duration-200 font-semibold ${
                  lineChartFilter === "income"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray y-700 hover:bg-gray-300"
                }`}
              >
                Income
              </button>
            </div>
          )}
          <button
            onClick={() =>
              setChartType(chartType === "doughnut" ? "line" : "doughnut")
            }
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 font-semibold"
          >
            {chartType === "doughnut" ? "Switch to Line Graph" : "Switch to Doughnut Graph"}
          </button>
        </div>
      </div>
      <div style={{ height: "350px" }}>
        {chartType === "doughnut" ? (
          <Doughnut data={doughnutData} options={doughnutOptions} />
        ) : (
          <Line data={lineData} options={lineOptions} />
        )}
      </div>
    </div>
  );
};

export default TransactionChart;
