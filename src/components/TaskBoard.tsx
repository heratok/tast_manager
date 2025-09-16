import React, { useState } from "react";
import type { Task } from "../hooks/useTaskFilters";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
}) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "Low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      onDelete(task.id);
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", task.id);
    if (onDragStart) {
      onDragStart();
    }
  };

  const handleDragEnd = () => {
    if (onDragEnd) {
      onDragEnd();
    }
  };

  return (
    <div
      className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-3 hover:shadow-md transition-shadow cursor-move"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm flex-1 mr-2">
          {task.title}
        </h3>
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
            task.priority
          )}`}
        >
          {task.priority}
        </span>
      </div>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
        {task.description}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
              clipRule="evenodd"
            />
          </svg>
          {task.dueDate}
        </div>
        <div className="flex space-x-1">
          <button
            onClick={() => onEdit(task)}
            className="p-1 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            title="Edit task"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            title="Delete task"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

interface KanbanColumnProps {
  title: string;
  tasks: Task[];
  count: number;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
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
  onDrop,
  onDragEnter,
  onDragLeave,
  onDragStart,
  onDragEnd,
  isDragOver = false,
}) => {
  const getColumnColor = (title: string) => {
    switch (title) {
      case "To Do":
        return "border-blue-200 dark:border-blue-800";
      case "In Progress":
        return "border-yellow-200 dark:border-yellow-800";
      case "Done":
        return "border-green-200 dark:border-green-800";
      default:
        return "border-gray-200 dark:border-gray-700";
    }
  };

  const getStatusFromTitle = (title: string): string => {
    switch (title) {
      case "To Do":
        return "todo";
      case "In Progress":
        return "inprogress";
      case "Done":
        return "done";
      default:
        return "todo";
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Allow drop
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    const newStatus = getStatusFromTitle(title);
    if (onDrop) {
      onDrop(taskId, newStatus);
    }
  };

  const handleDragEnter = () => {
    if (onDragEnter) {
      onDragEnter(title);
    }
  };

  const handleDragLeave = () => {
    if (onDragLeave) {
      onDragLeave();
    }
  };

  return (
    <div
      className={`flex-1 min-w-0 bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border-2 transition-colors ${
        isDragOver
          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
          : getColumnColor(title)
      }`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-900 dark:text-white text-lg">
          {title}
        </h2>
        <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-sm font-medium">
          {count}
        </span>
      </div>
      <div className="space-y-3 min-h-[400px]">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
          />
        ))}
        {tasks.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <svg
              className="w-12 h-12 mx-auto mb-3 opacity-50"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            </svg>
            No tasks yet
          </div>
        )}
      </div>
    </div>
  );
};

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
  const [draggedOverColumn, setDraggedOverColumn] = useState<string | null>(
    null
  );

  const handleDragStart = () => {
    // Optional: Add visual feedback or logging
  };

  const handleDragEnd = () => {
    setDraggedOverColumn(null);
  };

  const handleDrop = (taskId: string, newStatus: string) => {
    onMoveTask(taskId, newStatus as Task["status"]);
    setDraggedOverColumn(null);
  };

  const handleColumnDragOver = (columnTitle: string) => {
    setDraggedOverColumn(columnTitle);
  };

  const handleColumnDragLeave = () => {
    setDraggedOverColumn(null);
  };

  // Group tasks by status
  const todoTasks = filteredTasks.filter((task) => task.status === "todo");
  const inProgressTasks = filteredTasks.filter(
    (task) => task.status === "inprogress"
  );
  const doneTasks = filteredTasks.filter((task) => task.status === "done");

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      <KanbanColumn
        title="To Do"
        tasks={todoTasks}
        count={todoTasks.length}
        onEdit={onEditTask}
        onDelete={onDeleteTask}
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
        onDrop={handleDrop}
        onDragEnter={handleColumnDragOver}
        onDragLeave={handleColumnDragLeave}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        isDragOver={draggedOverColumn === "Done"}
      />
    </div>
  );
};

export default TaskBoard;
