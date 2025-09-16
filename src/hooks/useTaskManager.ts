import { useState, useEffect } from 'react';
import type { Task } from './useTaskFilters';
import { useNotifications } from '../context/NotificationContext';

export interface TaskFormData {
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
}

const STORAGE_KEY = 'kanban-tasks';

// Default tasks for first-time users
const defaultTasks: Task[] = [
  {
    id: "1",
    title: "Design new landing page",
    description: "Create wireframes and mockups for the new landing page design",
    priority: "High",
    dueDate: "2025-09-20",
    status: "todo",
  },
  {
    id: "2",
    title: "Implement user authentication",
    description: "Set up login and registration system with email verification",
    priority: "High",
    dueDate: "2025-09-18",
    status: "todo",
  },
  {
    id: "3",
    title: "Write API documentation",
    description: "Document all REST API endpoints with examples",
    priority: "Medium",
    dueDate: "2025-09-25",
    status: "todo",
  },
  {
    id: "4",
    title: "Fix responsive layout bugs",
    description: "Address mobile layout issues on various screen sizes",
    priority: "Medium",
    dueDate: "2025-09-22",
    status: "inprogress",
  },
  {
    id: "5",
    title: "Set up CI/CD pipeline",
    description: "Configure automated testing and deployment pipeline",
    priority: "Low",
    dueDate: "2025-09-30",
    status: "done",
  },
  {
    id: "6",
    title: "Update dependencies",
    description: "Review and update all project dependencies to latest versions",
    priority: "Low",
    dueDate: "2025-10-05",
    status: "done",
  },
  {
    id: "7",
    title: "Code review",
    description: "Review pull requests and provide feedback",
    priority: "Medium",
    dueDate: "2025-09-19",
    status: "inprogress",
  },
  {
    id: "8",
    title: "Database optimization",
    description: "Optimize database queries for better performance",
    priority: "High",
    dueDate: "2025-09-21",
    status: "done",
  },
];

// Helper functions for localStorage
const loadTasksFromStorage = (): Task[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsedTasks = JSON.parse(stored);
      // Validate that parsed data is an array of tasks
      if (Array.isArray(parsedTasks) && parsedTasks.every(task =>
        task.id && task.title && task.status
      )) {
        return parsedTasks;
      }
    }
  } catch (error) {
    console.warn('Failed to load tasks from localStorage:', error);
  }
  return defaultTasks;
};

const saveTasksToStorage = (tasks: Task[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn('Failed to save tasks to localStorage:', error);
  }
};

export const useTaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>(loadTasksFromStorage);
  const { addNotification } = useNotifications();

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const addTask = (taskData: TaskFormData) => {
    const newTask: Task = {
      id: Date.now().toString(),
      ...taskData,
      status: "todo",
    };
    setTasks(prev => [...prev, newTask]);
    addNotification({
      type: 'success',
      title: 'Task Created',
      message: `"${taskData.title}" has been added successfully`,
    });
  };

  const updateTask = (taskId: string, taskData: TaskFormData) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, ...taskData } : task
      )
    );
    addNotification({
      type: 'success',
      title: 'Task Updated',
      message: `"${taskData.title}" has been updated successfully`,
    });
  };

  const deleteTask = (taskId: string) => {
    const taskToDelete = tasks.find(task => task.id === taskId);
    setTasks(prev => prev.filter(task => task.id !== taskId));
    addNotification({
      type: 'success',
      title: 'Task Deleted',
      message: `"${taskToDelete?.title || 'Task'}" has been deleted`,
    });
  };

  const moveTask = (taskId: string, newStatus: Task['status']) => {
    const taskToMove = tasks.find(task => task.id === taskId);
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
    const statusText = newStatus === 'todo' ? 'To Do' :
                      newStatus === 'inprogress' ? 'In Progress' : 'Done';
    addNotification({
      type: 'info',
      title: 'Task Moved',
      message: `"${taskToMove?.title || 'Task'}" moved to ${statusText}`,
    });
  };

  const getTaskById = (taskId: string): Task | undefined => {
    return tasks.find(task => task.id === taskId);
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTaskById,
  };
};