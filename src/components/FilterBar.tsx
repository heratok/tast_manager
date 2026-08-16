import React from "react"
import type { FilterState } from "../hooks/useTaskFilters"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"
import { Search, X, Calendar, Flame } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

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
    <div className="bg-card border border-border/40 p-4 rounded-2xl shadow-xs space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
        {/* Search Bar */}
        <div className="relative flex-1">
          <label htmlFor="task-search" className="sr-only">Search tasks</label>
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-muted-foreground">
            <Search className="size-4" />
          </div>
          <Input
            id="task-search"
            type="text"
            placeholder="Search tasks..."
            value={filters.searchTerm}
            onChange={(e) => onUpdateFilter("searchTerm", e.target.value)}
            className="pl-9.5 pr-8 rounded-xl h-10 border-border/60 bg-background/50 focus-visible:ring-offset-0 focus-visible:ring-1"
          />
          {filters.searchTerm && (
            <button
              onClick={() => onUpdateFilter("searchTerm", "")}
              aria-label="Clear task search"
              className="absolute right-1 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center text-muted-foreground/60 hover:text-foreground transition-colors"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap md:flex-nowrap gap-3 items-center">
          {/* Priority Filter */}
          <div className="flex items-center space-x-2 min-w-[140px] flex-1 md:flex-initial">
            <Select
              value={filters.priorityFilter}
              onValueChange={(val) =>
                onUpdateFilter("priorityFilter", val as FilterState["priorityFilter"])
              }
            >
              <SelectTrigger aria-label="Filter by priority" className="rounded-xl h-10 border-border/60 bg-background/50 text-xs text-muted-foreground [&_span]:text-foreground [&_span]:font-medium flex gap-2">
                <Flame className="size-3.5 text-muted-foreground/80 shrink-0" />
                <SelectValue placeholder="Priority: All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Priorities</SelectItem>
                <SelectItem value="Low">Low Priority</SelectItem>
                <SelectItem value="Medium">Medium Priority</SelectItem>
                <SelectItem value="High">High Priority</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Due Date Filter */}
          <div className="flex items-center space-x-2 min-w-[140px] flex-1 md:flex-initial">
            <Select
              value={filters.dueDateFilter}
              onValueChange={(val) =>
                onUpdateFilter("dueDateFilter", val as FilterState["dueDateFilter"])
              }
            >
              <SelectTrigger aria-label="Filter by due date" className="rounded-xl h-10 border-border/60 bg-background/50 text-xs text-muted-foreground [&_span]:text-foreground [&_span]:font-medium flex gap-2">
                <Calendar className="size-3.5 text-muted-foreground/80 shrink-0" />
                <SelectValue placeholder="Due Date: All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Dates</SelectItem>
                <SelectItem value="Upcoming">Upcoming</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Clear Filters Button */}
          <AnimatePresence>
            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="w-full md:w-auto"
              >
                <Button
                  variant="outline"
                  onClick={onClearFilters}
                  className="rounded-xl h-10 border-dashed border-primary/40 hover:border-primary text-xs flex gap-1.5 w-full md:w-auto px-4 font-semibold text-primary hover:text-primary hover:bg-primary/5"
                >
                  <X className="size-3.5" />
                  Clear Filters
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Filter Badges / Summary */}
      <AnimatePresence>
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap items-center gap-2 pt-1.5 overflow-hidden text-xs text-muted-foreground"
          >
             <span aria-live="polite">Showing {filteredCount} of {totalTasks} tasks matched:</span>

            {filters.searchTerm && (
              <Badge variant="secondary" className="rounded-lg py-0.5 px-2 flex items-center gap-1">
                Keyword: "{filters.searchTerm}"
                 <button aria-label="Remove keyword filter" onClick={() => onUpdateFilter("searchTerm", "")} className="size-11 inline-flex items-center justify-center hover:text-foreground">
                  <X className="size-3" />
                </button>
              </Badge>
            )}

            {filters.priorityFilter !== "All" && (
              <Badge
                variant={
                  filters.priorityFilter === "High"
                    ? "destructive"
                    : filters.priorityFilter === "Medium"
                    ? "warning"
                    : "success"
                }
                className="rounded-lg py-0.5 px-2 flex items-center gap-1 text-[10px] uppercase font-extrabold"
              >
                Priority: {filters.priorityFilter}
                 <button aria-label="Remove priority filter" onClick={() => onUpdateFilter("priorityFilter", "All")} className="size-11 inline-flex items-center justify-center hover:text-foreground">
                  <X className="size-3" />
                </button>
              </Badge>
            )}

            {filters.dueDateFilter !== "All" && (
              <Badge variant="outline" className="rounded-lg py-0.5 px-2 border-primary/20 text-primary flex items-center gap-1">
                Due: {filters.dueDateFilter}
                 <button aria-label="Remove due date filter" onClick={() => onUpdateFilter("dueDateFilter", "All")} className="size-11 inline-flex items-center justify-center hover:text-foreground">
                  <X className="size-3" />
                </button>
              </Badge>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default FilterBar
