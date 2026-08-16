import React from "react"
import { useTaskManager } from "../hooks/useTaskManager"
import { useTheme } from "../hooks/useTheme"
import { Bar } from "react-chartjs-2"
import { Badge } from "./ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Progress } from "./ui/progress"
import { Separator } from "./ui/separator"
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Flame,
  TrendingUp,
  CalendarDays,
  ChevronRight,
  Sparkles,
} from "lucide-react"
import { motion } from "framer-motion"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js"

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const Dashboard: React.FC = () => {
  const { tasks } = useTaskManager()
  useTheme()

  // Calculate statistics
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.status === "done").length
  const pendingTasks = tasks.filter((task) => task.status === "todo").length
  const inProgressTasks = tasks.filter(
    (task) => task.status === "inprogress"
  ).length

  // Calculate overdue tasks
  const today = new Date()
  const overdueTasks = tasks.filter((task) => {
    const dueDate = new Date(task.dueDate)
    return dueDate < today && task.status !== "done"
  }).length

  // Calculate priority distribution
  const priorityStats = {
    Low: tasks.filter((task) => task.priority === "Low").length,
    Medium: tasks.filter((task) => task.priority === "Medium").length,
    High: tasks.filter((task) => task.priority === "High").length,
  }

  // Calculate completion rate
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const cssVariables = getComputedStyle(document.documentElement)
  const chartColor = (name: string) => `hsl(${cssVariables.getPropertyValue(name).trim()})`
  const chartLow = chartColor("--chart-low")
  const chartMedium = chartColor("--chart-medium")
  const chartHigh = chartColor("--chart-high")
  const foregroundColor = chartColor("--muted-foreground")
  const borderColor = chartColor("--border")

  // Chart data
  const chartData = {
    labels: ["Low Priority", "Medium Priority", "High Priority"],
    datasets: [
      {
        label: "Tasks",
        data: [priorityStats.Low, priorityStats.Medium, priorityStats.High],
        backgroundColor: [
          chartLow,
          chartMedium,
          chartHigh,
        ],
        borderColor: [
          chartLow,
          chartMedium,
          chartHigh,
        ],
        borderWidth: 1.5,
        borderRadius: 8,
        borderSkipped: false,
        barThickness: 32,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Clean look, no legend needed
      },
      tooltip: {
         backgroundColor: chartColor("--popover"),
        titleFont: { size: 13, weight: "bold" as const },
        bodyFont: { size: 12 },
        padding: 12,
        cornerRadius: 8,
        boxPadding: 4,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
           color: foregroundColor,
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
           color: borderColor,
        },
        ticks: {
          stepSize: 1,
           color: foregroundColor,
          font: {
            size: 11,
          },
        },
      },
    },
  }

  const statsCards = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: ClipboardList,
      gradient: "from-blue-500/10 to-indigo-500/10 border-blue-500/20",
      textColor: "text-blue-600 dark:text-blue-400",
      bgIcon: "bg-blue-500/20",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: CheckCircle2,
      gradient: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20",
      textColor: "text-emerald-600 dark:text-emerald-400",
      bgIcon: "bg-emerald-500/20",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      icon: Clock,
      gradient: "from-amber-500/10 to-orange-500/10 border-amber-500/20",
      textColor: "text-amber-600 dark:text-amber-400",
      bgIcon: "bg-amber-500/20",
    },
    {
      title: "Pending",
      value: pendingTasks,
      icon: Clock,
      gradient: "from-sky-500/10 to-cyan-500/10 border-sky-500/20",
      textColor: "text-sky-600 dark:text-sky-400",
      bgIcon: "bg-sky-500/20",
    },
    {
      title: "Overdue",
      value: overdueTasks,
      icon: AlertTriangle,
      gradient: "from-rose-500/10 to-red-500/10 border-rose-500/20",
      textColor: "text-rose-600 dark:text-rose-400",
      bgIcon: "bg-rose-500/20",
    },
  ]

  // Framer Motion presets
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
  }

  return (
    <div className="flex-1 p-4 md:p-6 bg-background overflow-y-auto">
      <div className="container mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between"
        >
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
              Dashboard
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Overview of your tasks and productivity metrics
            </p>
          </div>
          {totalTasks > 0 && completionRate >= 80 && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-3.5 py-1.5 rounded-2xl text-xs font-semibold"
            >
              <Sparkles className="size-4 animate-pulse" />
              On Track! Amazing completion rate.
            </motion.div>
          )}
        </motion.div>

        {/* Statistics Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        >
          {statsCards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className={`relative overflow-hidden border bg-gradient-to-br ${card.gradient}`}>
                  <CardContent className="p-5 flex items-center justify-between">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        {card.title}
                      </p>
                      <h3 className="text-3xl font-extrabold text-foreground tracking-tight">
                        {card.value}
                      </h3>
                    </div>
                    <div className={`p-3 rounded-xl ${card.bgIcon} ${card.textColor}`}>
                      <Icon className="size-5" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Charts & Summary Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Priority Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="h-full">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="size-4.5 text-primary" />
                  Task Priority Distribution
                </CardTitle>
                <CardDescription>
                  Analyzing task counts categorized by high, medium, and low priority
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 sm:h-72 mt-4 relative">
                  <Bar data={chartData} options={chartOptions} />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">Productivity Metrics</CardTitle>
                <CardDescription>Real-time calculation of completion state</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Radial/Linear Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span className="text-muted-foreground">Completion Rate</span>
                    <span className="text-primary font-bold">{completionRate}%</span>
                  </div>
                  <Progress value={completionRate} className="h-2.5 rounded-full" />
                </div>

                <Separator className="bg-border/60" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border/30">
                    <div className="flex items-center space-x-3 text-sm">
                      <Clock className="size-4 text-amber-500" />
                      <span className="text-foreground font-medium">Active Tasks</span>
                    </div>
                    <Badge variant="secondary" className="font-bold">
                      {inProgressTasks + pendingTasks}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border/30">
                    <div className="flex items-center space-x-3 text-sm">
                      <Flame className="size-4 text-rose-500 animate-pulse" />
                      <span className="text-foreground font-medium">High Priority</span>
                    </div>
                    <Badge variant="destructive" className="font-bold">
                      {priorityStats.High}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border/30">
                    <div className="flex items-center space-x-3 text-sm">
                      <CalendarDays className="size-4 text-blue-500" />
                      <span className="text-foreground font-medium">Due in 7 Days</span>
                    </div>
                    <Badge variant="outline" className="font-bold border-blue-500/20 text-blue-600 dark:text-blue-400">
                      {
                        tasks.filter((task) => {
                          const dueDate = new Date(task.dueDate)
                          const diffTime = dueDate.getTime() - today.getTime()
                          const diffDays = Math.ceil(
                            diffTime / (1000 * 60 * 60 * 24)
                          )
                          return (
                            diffDays <= 7 && diffDays >= 0 && task.status !== "done"
                          )
                        }).length
                      }
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Tasks Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recent Activities</CardTitle>
                <CardDescription>Your latest tasks and their details</CardDescription>
              </div>
              <Badge variant="outline" className="text-xs">
                Showing {Math.min(5, tasks.length)} tasks
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-border/40">
                {tasks.slice(0, 5).map((task) => (
                  <motion.div
                    key={task.id}
                    whileHover={{ x: 3 }}
                    className="flex items-center justify-between py-3.5 group cursor-pointer first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <span
                        className={`size-2.5 rounded-full shrink-0 ${
                          task.status === "done"
                            ? "bg-emerald-500 shadow-sm shadow-emerald-500/20"
                            : task.status === "inprogress"
                            ? "bg-amber-500 shadow-sm shadow-amber-500/20 animate-pulse"
                            : "bg-slate-400"
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                          {task.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate max-w-lg">
                          {task.description || "No description provided."}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 shrink-0">
                      <Badge
                        variant={
                          task.priority === "High"
                            ? "destructive"
                            : task.priority === "Medium"
                            ? "warning"
                            : "success"
                        }
                        className="text-[10px] uppercase font-bold"
                      >
                        {task.priority}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(task.dueDate).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <ChevronRight className="size-4 text-muted-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </motion.div>
                ))}
                {tasks.length === 0 && (
                  <div className="text-center py-10 text-muted-foreground">
                    <ClipboardList className="size-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">No tasks created yet.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
