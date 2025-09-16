import { useState, useMemo } from 'react';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
  status: "todo" | "inprogress" | "done";
}

export interface FilterState {
  searchTerm: string;
  priorityFilter: "All" | "Low" | "Medium" | "High";
  dueDateFilter: "All" | "Upcoming" | "Overdue";
}

export const useTaskFilters = (tasks: Task[]) => {
  const [filters, setFilters] = useState<FilterState>({
    searchTerm: "",
    priorityFilter: "All",
    dueDateFilter: "All",
  });

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      searchTerm: "",
      priorityFilter: "All",
      dueDateFilter: "All",
    });
  };

  const filteredTasks = useMemo(() => {
    const filterTasksBySearch = (tasks: Task[]): Task[] => {
      if (!filters.searchTerm.trim()) return tasks;
      return tasks.filter((task) =>
        task.title.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    };

    const filterTasksByPriority = (tasks: Task[]): Task[] => {
      if (filters.priorityFilter === "All") return tasks;
      return tasks.filter((task) => task.priority === filters.priorityFilter);
    };

    const filterTasksByDueDate = (tasks: Task[]): Task[] => {
      if (filters.dueDateFilter === "All") return tasks;

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      return tasks.filter((task) => {
        const dueDate = new Date(task.dueDate);
        dueDate.setHours(0, 0, 0, 0);

        if (filters.dueDateFilter === "Upcoming") {
          return dueDate >= today;
        } else if (filters.dueDateFilter === "Overdue") {
          return dueDate < today;
        }
        return true;
      });
    };

    let result = tasks;
    result = filterTasksBySearch(result);
    result = filterTasksByPriority(result);
    result = filterTasksByDueDate(result);
    return result;
  }, [tasks, filters]);

  const hasActiveFilters = filters.searchTerm !== "" ||
                          filters.priorityFilter !== "All" ||
                          filters.dueDateFilter !== "All";

  return {
    filters,
    updateFilter,
    clearFilters,
    filteredTasks,
    hasActiveFilters,
    totalTasks: tasks.length,
    filteredCount: filteredTasks.length,
  };
};