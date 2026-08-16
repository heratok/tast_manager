import React, { useState } from "react"
import type { Task } from "../hooks/useTaskFilters"
import { Badge } from "./ui/badge"
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Calendar, Edit3, Trash2, CheckCircle2, Circle, Clock } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onMove: (taskId: string, newStatus: Task["status"]) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  onMove,
  onDragStart,
  onDragEnd,
}) => {
  const [isDragging, setIsDragging] = useState(false)

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent click through
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      onDelete(task.id)
    }
  }

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true)
    e.dataTransfer.setData("text/plain", task.id)
    if (onDragStart) {
      onDragStart()
    }
  }

  const handleDragEnd = () => {
    setIsDragging(false)
    if (onDragEnd) {
      onDragEnd()
    }
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: isDragging ? 0.4 : 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
      }}
      className="group cursor-grab active:cursor-grabbing outline-none mb-3"
    >
      <div draggable onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <Card className="border border-border/40 bg-card hover:border-primary/30 dark:hover:border-primary/20 hover:shadow-md transition-all duration-200 overflow-hidden">
        <CardContent className="p-4 space-y-3.5">
          {/* Top Row: Title & Priority */}
          <div className="flex justify-between items-start gap-2">
            <h4 className="font-semibold text-foreground text-sm leading-tight line-clamp-1 group-hover:text-primary transition-colors">
              {task.title}
            </h4>
            <Badge
              variant={
                task.priority === "High"
                  ? "destructive"
                  : task.priority === "Medium"
                  ? "warning"
                  : "success"
              }
              className="text-[9px] uppercase font-bold shrink-0 tracking-wider h-5 px-2"
            >
              {task.priority}
            </Badge>
          </div>

          {/* Body: Description */}
          {task.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          )}

          {/* Bottom Row: Due Date & Actions */}
          <div className="flex items-center justify-between pt-1 text-xs">
            {/* Due Date */}
            <div className="flex items-center text-muted-foreground gap-1 font-medium bg-muted/40 py-1 px-2 rounded-lg border border-border/20">
              <Calendar className="size-3.5 text-muted-foreground/80" />
              <span>
                {new Date(task.dueDate).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>

            {/* Quick Actions */}
            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation()
                  onEdit(task)
                }}
                 className="size-11 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary"
                 aria-label={`Edit task: ${task.title}`}
                 title="Edit task"
              >
                <Edit3 className="size-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDelete}
                 className="size-11 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
                 aria-label={`Delete task: ${task.title}`}
                 title="Delete task"
              >
                <Trash2 className="size-3.5" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor={`task-status-${task.id}`} className="sr-only">Change status for {task.title}</label>
            <Select value={task.status} onValueChange={(value) => onMove(task.id, value as Task["status"])}>
              <SelectTrigger id={`task-status-${task.id}`} aria-label={`Change status for ${task.title}`} className="h-11 min-w-0 flex-1 rounded-lg text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todo">To Do</SelectItem>
                <SelectItem value="inprogress">In Progress</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      </div>
    </motion.div>
  )
}

interface KanbanColumnProps {
  title: string;
  tasks: Task[];
  count: number;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onMove: (taskId: string, newStatus: Task["status"]) => void;
  onDrop?: (taskId: string, newStatus: string) => void;
  onDragEnter?: (columnTitle: string) => void;
  onDragLeave?: () => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  isDragOver?: boolean;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  tasks,
  count,
  onEdit,
  onDelete,
  onMove,
  onDrop,
  onDragEnter,
  onDragLeave,
  onDragStart,
  onDragEnd,
  isDragOver = false,
}) => {
  const getColumnStyle = (title: string) => {
    switch (title) {
      case "To Do":
        return {
          border: "border-blue-500/10",
          iconColor: "text-blue-500",
          icon: Circle,
        }
      case "In Progress":
        return {
          border: "border-amber-500/10",
          iconColor: "text-amber-500 animate-pulse-subtle",
          icon: Clock,
        }
      case "Done":
        return {
          border: "border-emerald-500/10",
          iconColor: "text-emerald-500",
          icon: CheckCircle2,
        }
      default:
        return {
          border: "border-border/30",
          iconColor: "text-muted-foreground",
          icon: Circle,
        }
    }
  }

  const getStatusFromTitle = (title: string): string => {
    switch (title) {
      case "To Do":
        return "todo"
      case "In Progress":
        return "inprogress"
      case "Done":
        return "done"
      default:
        return "todo"
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData("text/plain")
    const newStatus = getStatusFromTitle(title)
    if (onDrop) {
      onDrop(taskId, newStatus)
    }
  }

  const handleDragEnter = () => {
    if (onDragEnter) {
      onDragEnter(title)
    }
  }

  const handleDragLeave = () => {
    if (onDragLeave) {
      onDragLeave()
    }
  }

  const columnConfig = getColumnStyle(title)
  const IconComponent = columnConfig.icon

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
        className={`flex-1 min-w-0 md:min-w-[280px] bg-muted/20 border rounded-2xl p-4 flex flex-col transition-all duration-300 ${
        isDragOver
          ? "border-primary bg-primary/5 ring-1 ring-primary/10 shadow-sm"
          : `${columnConfig.border} bg-muted/10`
      }`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 pb-1">
        <div className="flex items-center space-x-2.5">
          <IconComponent className={`size-4.5 ${columnConfig.iconColor}`} />
          <h3 className="font-bold text-foreground text-base tracking-tight">
            {title}
          </h3>
        </div>
        <Badge variant="secondary" className="font-bold px-2.5 h-5 rounded-md">
          {count}
        </Badge>
      </div>

      {/* Task List container */}
      <div className="flex-1 overflow-y-auto min-h-[350px] scrollbar-none pr-1">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onMove={onMove}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full flex flex-col items-center justify-center py-16 text-center text-muted-foreground/60"
          >
            <div className="p-3.5 bg-muted/40 rounded-full border border-border/20 mb-3.5">
              <IconComponent className="size-5.5 text-muted-foreground/40" />
            </div>
            <p className="text-xs font-semibold">Empty Column</p>
            <p className="text-[10px] text-muted-foreground/40 max-w-[150px] mt-1">
              Drag tasks here or create one from the toolbar.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

interface TaskBoardProps {
  filteredTasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onMoveTask: (taskId: string, newStatus: Task["status"]) => void;
}

const TaskBoard: React.FC<TaskBoardProps> = ({
  filteredTasks,
  onEditTask,
  onDeleteTask,
  onMoveTask,
}) => {
  const [draggedOverColumn, setDraggedOverColumn] = useState<string | null>(null)

  const handleDragStart = () => {}

  const handleDragEnd = () => {
    setDraggedOverColumn(null)
  }

  const handleDrop = (taskId: string, newStatus: string) => {
    onMoveTask(taskId, newStatus as Task["status"])
    setDraggedOverColumn(null)
  }

  const handleColumnDragOver = (columnTitle: string) => {
    setDraggedOverColumn(columnTitle)
  }

  const handleColumnDragLeave = () => {
    setDraggedOverColumn(null)
  }

  // Group tasks by status
  const todoTasks = filteredTasks.filter((task) => task.status === "todo")
  const inProgressTasks = filteredTasks.filter(
    (task) => task.status === "inprogress"
  )
  const doneTasks = filteredTasks.filter((task) => task.status === "done")

  return (
    <div className="grid min-w-0 grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 h-full items-start">
      <KanbanColumn
        title="To Do"
        tasks={todoTasks}
        count={todoTasks.length}
        onEdit={onEditTask}
        onDelete={onDeleteTask}
        onMove={onMoveTask}
        onDrop={handleDrop}
        onDragEnter={handleColumnDragOver}
        onDragLeave={handleColumnDragLeave}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        isDragOver={draggedOverColumn === "To Do"}
      />
      <KanbanColumn
        title="In Progress"
        tasks={inProgressTasks}
        count={inProgressTasks.length}
        onEdit={onEditTask}
        onDelete={onDeleteTask}
        onMove={onMoveTask}
        onDrop={handleDrop}
        onDragEnter={handleColumnDragOver}
        onDragLeave={handleColumnDragLeave}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        isDragOver={draggedOverColumn === "In Progress"}
      />
      <KanbanColumn
        title="Done"
        tasks={doneTasks}
        count={doneTasks.length}
        onEdit={onEditTask}
        onDelete={onDeleteTask}
        onMove={onMoveTask}
        onDrop={handleDrop}
        onDragEnter={handleColumnDragOver}
        onDragLeave={handleColumnDragLeave}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        isDragOver={draggedOverColumn === "Done"}
      />
    </div>
  )
}

export default TaskBoard
