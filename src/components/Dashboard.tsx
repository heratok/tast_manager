import React from "react";
import { useTaskManager } from "../hooks/useTaskManager";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard: React.FC = () => {
  const { tasks } = useTaskManager();

  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === "done").length;
  const pendingTasks = tasks.filter((task) => task.status === "todo").length;
  const inProgressTasks = tasks.filter(
    (task) => task.status === "inprogress"
  ).length;

  // Calculate overdue tasks
  const today = new Date();
  const overdueTasks = tasks.filter((task) => {
    const dueDate = new Date(task.dueDate);
    return dueDate < today && task.status !== "done";
  }).length;

  // Calculate priority distribution
  const priorityStats = {
    Low: tasks.filter((task) => task.priority === "Low").length,
    Medium: tasks.filter((task) => task.priority === "Medium").length,
    High: tasks.filter((task) => task.priority === "High").length,
  };

  // Chart data
  const chartData = {
    labels: ["Low", "Medium", "High"],
    datasets: [
      {
        label: "Tasks by Priority",
        data: [priorityStats.Low, priorityStats.Medium, priorityStats.High],
        backgroundColor: [
          "rgba(34, 197, 94, 0.8)", // Green for Low
          "rgba(251, 191, 36, 0.8)", // Yellow for Medium
          "rgba(239, 68, 68, 0.8)", // Red for High
        ],
        borderColor: [
          "rgb(34, 197, 94)",
          "rgb(251, 191, 36)",
          "rgb(239, 68, 68)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Task Distribution by Priority",
        font: {
          size: 16,
          weight: "bold" as const,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const statsCards = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: "📋",
      color: "blue",
      bgColor: "bg-blue-100 dark:bg-blue-900",
      textColor: "text-blue-600 dark:text-blue-400",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: "✅",
      color: "green",
      bgColor: "bg-green-100 dark:bg-green-900",
      textColor: "text-green-600 dark:text-green-400",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      icon: "⏳",
      color: "yellow",
      bgColor: "bg-yellow-100 dark:bg-yellow-900",
      textColor: "text-yellow-600 dark:text-yellow-400",
    },
    {
      title: "Pending",
      value: pendingTasks,
      icon: "📝",
      color: "purple",
      bgColor: "bg-purple-100 dark:bg-purple-900",
      textColor: "text-purple-600 dark:text-purple-400",
    },
    {
      title: "Overdue",
      value: overdueTasks,
      icon: "⚠️",
      color: "red",
      bgColor: "bg-red-100 dark:bg-red-900",
      textColor: "text-red-600 dark:text-red-400",
    },
  ];

  return (
    <main className="flex-1 p-4 md:p-6 bg-gray-100 dark:bg-gray-900 overflow-y-auto">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
            Dashboard
          </h1>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Overview of your tasks and productivity metrics
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 mb-6 md:mb-8">
          {statsCards.map((card, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                    {card.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {card.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 ${card.bgColor} rounded-lg flex items-center justify-center`}
                >
                  <span className={`${card.textColor} text-xl`}>
                    {card.icon}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Priority Chart */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Task Priority Distribution
            </h2>
            <div className="h-64 md:h-80">
              <Bar data={chartData} options={chartOptions} />
            </div>
          </div>

          {/* Recent Activity or Summary */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Quick Summary
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">
                  Completion Rate
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {totalTasks > 0
                    ? Math.round((completedTasks / totalTasks) * 100)
                    : 0}
                  %
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">
                  Active Tasks
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {inProgressTasks + pendingTasks}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">
                  High Priority
                </span>
                <span className="font-semibold text-red-600 dark:text-red-400">
                  {priorityStats.High}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-gray-700 dark:text-gray-300">
                  Tasks Due Soon
                </span>
                <span className="font-semibold text-yellow-600 dark:text-yellow-400">
                  {
                    tasks.filter((task) => {
                      const dueDate = new Date(task.dueDate);
                      const diffTime = dueDate.getTime() - today.getTime();
                      const diffDays = Math.ceil(
                        diffTime / (1000 * 60 * 60 * 24)
                      );
                      return (
                        diffDays <= 7 && diffDays >= 0 && task.status !== "done"
                      );
                    }).length
                  }
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Tasks Preview */}
        <div className="mt-6 md:mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Tasks
          </h2>
          <div className="space-y-3">
            {tasks.slice(0, 5).map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      task.status === "done"
                        ? "bg-green-500"
                        : task.status === "inprogress"
                        ? "bg-yellow-500"
                        : "bg-gray-500"
                    }`}
                  ></div>
                  <div>
                    <span className="text-gray-900 dark:text-white font-medium">
                      {task.title}
                    </span>
                    <span
                      className={`ml-2 text-xs px-2 py-1 rounded-full ${
                        task.priority === "High"
                          ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                          : task.priority === "Medium"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                          : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {new Date(task.dueDate).toLocaleDateString()}
                </span>
              </div>
            ))}
            {tasks.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                No tasks yet. Create your first task to get started!
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
