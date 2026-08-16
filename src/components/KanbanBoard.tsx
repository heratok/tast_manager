import React, { useState } from "react"
import { useTaskManager } from "../hooks/useTaskManager"
import { useTaskFilters } from "../hooks/useTaskFilters"
import FilterBar from "./FilterBar"
import TaskBoard from "./TaskBoard"
import TaskModal from "./TaskModal"
import { Button } from "./ui/button"
import { Plus } from "lucide-react"
import { motion } from "framer-motion"
import type { Task } from "../hooks/useTaskFilters"
import type { TaskFormData } from "../hooks/useTaskManager"

const KanbanBoard: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useTaskManager()
  const {
    filters,
    updateFilter,
    clearFilters,
    filteredTasks,
    hasActiveFilters,
    totalTasks,
    filteredCount,
  } = useTaskFilters(tasks)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | undefined>()
  const [modalMode, setModalMode] = useState<"create" | "edit">("create")

  const handleNewTask = () => {
    setEditingTask(undefined)
    setModalMode("create")
    setIsModalOpen(true)
  }

  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setModalMode("edit")
    setIsModalOpen(true)
  }

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId)
  }

  const handleSaveTask = (taskData: TaskFormData) => {
    if (modalMode === "create") {
      addTask(taskData)
    } else if (editingTask) {
      updateTask(editingTask.id, taskData)
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTask(undefined)
  }

  const handleMoveTask = (taskId: string, newStatus: Task["status"]) => {
    moveTask(taskId, newStatus)
  }

  return (
    <div className="min-w-0 flex-1 p-4 md:p-6 bg-background h-full flex flex-col overflow-y-auto">
      <div className="container mx-auto max-w-7xl h-full flex flex-col space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
        >
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
              My Tasks
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Organize, prioritize, and track your progress with our dynamic Kanban board
            </p>
          </div>
          <Button
            onClick={handleNewTask}
            className="rounded-xl h-10 px-4 text-xs font-semibold flex items-center gap-1.5 w-full sm:w-auto shadow-sm hover:shadow-md hover:scale-[1.01] transition-all"
          >
            <Plus className="size-4 shrink-0 stroke-[2.5px]" />
            New Task
          </Button>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <FilterBar
            filters={filters}
            onUpdateFilter={updateFilter}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
            totalTasks={totalTasks}
            filteredCount={filteredCount}
          />
        </motion.div>

        {/* Kanban Board */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="flex-1 min-h-0"
        >
          <TaskBoard
            filteredTasks={filteredTasks}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onMoveTask={handleMoveTask}
          />
        </motion.div>

        {/* Task Modal */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
          initialData={editingTask}
          mode={modalMode}
        />
      </div>
    </div>
  )
}

export default KanbanBoard
