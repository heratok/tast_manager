import React, { useState } from "react";
import { useTaskManager } from "../hooks/useTaskManager";
import { useTaskFilters } from "../hooks/useTaskFilters";
import FilterBar from "./FilterBar";
import TaskBoard from "./TaskBoard";
import TaskModal from "./TaskModal";
import { useTheme } from "../hooks/useTheme";
import type { Task } from "../hooks/useTaskFilters";
import type { TaskFormData } from "../hooks/useTaskManager";

const KanbanBoard: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useTaskManager();
  const { themeColors } = useTheme();
  const {
    filters,
    updateFilter,
    clearFilters,
    filteredTasks,
    hasActiveFilters,
    totalTasks,
    filteredCount,
  } = useTaskFilters(tasks);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");

  const handleNewTask = () => {
    setEditingTask(undefined);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask(taskId);
  };

  const handleSaveTask = (taskData: TaskFormData) => {
    if (modalMode === "create") {
      addTask(taskData);
    } else if (editingTask) {
      updateTask(editingTask.id, taskData);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(undefined);
  };

  const handleMoveTask = (taskId: string, newStatus: Task["status"]) => {
    moveTask(taskId, newStatus);
  };

  return (
    <div className="flex-1 p-4 md:p-6 bg-gray-100 dark:bg-gray-900 h-full flex flex-col">
      <div className="container mx-auto max-w-7xl h-full flex flex-col">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 truncate">
                My Tasks
              </h1>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
                Organize and track your tasks with our Kanban board
              </p>
            </div>
            <button
              onClick={handleNewTask}
              className={`${themeColors.primary} ${themeColors.primaryHover} text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 w-full sm:w-auto justify-center`}
            >
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span className="whitespace-nowrap">New Task</span>
            </button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-4 md:mb-6">
          <FilterBar
            filters={filters}
            onUpdateFilter={updateFilter}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
            totalTasks={totalTasks}
            filteredCount={filteredCount}
          />
        </div>

        {/* Kanban Board */}
        <div className="flex-1">
          <TaskBoard
            filteredTasks={filteredTasks}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onMoveTask={handleMoveTask}
          />
        </div>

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
  );
};

export default KanbanBoard;
