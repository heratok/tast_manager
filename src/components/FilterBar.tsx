import React from "react";
import type { FilterState } from "../hooks/useTaskFilters";

interface FilterBarProps {
  filters: FilterState;
  onUpdateFilter: <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  totalTasks: number;
  filteredCount: number;
}

const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onUpdateFilter,
  onClearFilters,
  hasActiveFilters,
  totalTasks,
  filteredCount,
}) => {
  return (
    <div className="mb-4 md:mb-6 bg-white dark:bg-gray-800 p-3 md:p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col lg:flex-row gap-3 md:gap-4 items-stretch lg:items-center">
        {/* Search Bar */}
        <div className="flex-1 min-w-0">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={filters.searchTerm}
              onChange={(e) => onUpdateFilter("searchTerm", e.target.value)}
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base"
            />
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 items-stretch sm:items-center">
          {/* Priority Filter */}
          <div className="flex items-center space-x-2 min-w-0">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
              Priority:
            </label>
            <select
              value={filters.priorityFilter}
              onChange={(e) =>
                onUpdateFilter(
                  "priorityFilter",
                  e.target.value as FilterState["priorityFilter"]
                )
              }
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white text-sm"
            >
              <option value="All">All</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          {/* Due Date Filter */}
          <div className="flex items-center space-x-2 min-w-0">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
              Due Date:
            </label>
            <select
              value={filters.dueDateFilter}
              onChange={(e) =>
                onUpdateFilter(
                  "dueDateFilter",
                  e.target.value as FilterState["dueDateFilter"]
                )
              }
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white text-sm"
            >
              <option value="All">All</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="px-3 md:px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors whitespace-nowrap"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Filter Summary */}
      {hasActiveFilters && (
        <div className="mt-3 text-xs md:text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredCount} of {totalTasks} tasks
          {filters.searchTerm && <span> • Search: "{filters.searchTerm}"</span>}
          {filters.priorityFilter !== "All" && (
            <span> • Priority: {filters.priorityFilter}</span>
          )}
          {filters.dueDateFilter !== "All" && (
            <span> • Due: {filters.dueDateFilter}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterBar;
