import React, { useState, useEffect } from "react"
import type { Task } from "../hooks/useTaskFilters"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { Button } from "./ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "./ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"
import { AlertCircle } from "lucide-react"

export interface TaskFormData {
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
}

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskData: TaskFormData) => void;
  initialData?: Task;
  mode: "create" | "edit";
}

const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  mode,
}) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  })

  const [errors, setErrors] = useState<Partial<TaskFormData>>({})

  // Sync state when modal opens or initialData changes
  useEffect(() => {
    if (isOpen) {
      setFormData({
        title: initialData?.title || "",
        description: initialData?.description || "",
        priority: initialData?.priority || "Medium",
        dueDate: initialData?.dueDate || "",
      })
      setErrors({})
    }
  }, [initialData, isOpen])

  const validateForm = (): boolean => {
    const newErrors: Partial<TaskFormData> = {}

    if (!formData.title.trim()) {
      newErrors.title = "Title is required"
    }

    if (!formData.dueDate) {
      newErrors.dueDate = "Due date is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSave(formData)
      onClose()
    }
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[460px] border border-border/40 p-6 overflow-hidden">
        <DialogHeader className="space-y-1.5">
          <DialogTitle className="text-xl font-bold tracking-tight text-foreground">
            {mode === "create" ? "Create New Task" : "Edit Task Details"}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {mode === "create"
              ? "Add a new item to your board. Fill out the details below."
              : "Update your task details and deadline. Changes apply instantly."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-3">
          {/* Title field */}
          <div className="space-y-1.5">
            <label htmlFor="task-title" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Title <span className="text-destructive">*</span>
            </label>
            <Input
              type="text"
              id="task-title"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "task-title-error" : undefined}
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className={`rounded-xl h-10 border-border/60 bg-background/50 focus-visible:ring-offset-0 focus-visible:ring-1 ${
                errors.title ? "border-destructive focus-visible:ring-destructive" : ""
              }`}
              placeholder="What are you working on?"
            />
            {errors.title && (
              <p id="task-title-error" className="text-xs text-destructive flex items-center gap-1 font-medium mt-1">
                <AlertCircle className="size-3.5" />
                {errors.title}
              </p>
            )}
          </div>

          {/* Description field */}
          <div className="space-y-1.5">
            <label htmlFor="task-description" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Description
            </label>
              <Textarea
              id="task-description"
              aria-invalid={false}
              aria-describedby="task-description-hint"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={3}
              className="rounded-xl border-border/60 bg-background/50 focus-visible:ring-offset-0 focus-visible:ring-1 resize-none text-sm p-3"
              placeholder="Provide a short description of the task..."
            />
            <p id="task-description-hint" className="sr-only">Optional task details</p>
          </div>

          {/* Double Columns for Priority & Due Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Priority Select */}
            <div className="space-y-1.5">
              <label htmlFor="task-priority" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Priority
              </label>
              <Select
                value={formData.priority}
                onValueChange={(val) =>
                  setFormData({
                    ...formData,
                    priority: val as "Low" | "Medium" | "High",
                  })
                }
              >
                <SelectTrigger id="task-priority" aria-invalid={false} aria-describedby="task-priority-hint" className="rounded-xl h-10 border-border/60 bg-background/50 text-xs text-muted-foreground [&_span]:text-foreground [&_span]:font-medium">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low Priority</SelectItem>
                  <SelectItem value="Medium">Medium Priority</SelectItem>
                  <SelectItem value="High">High Priority</SelectItem>
                </SelectContent>
              </Select>
              <p id="task-priority-hint" className="sr-only">Choose a priority for this task</p>
            </div>

            {/* Due Date Input */}
            <div className="space-y-1.5">
                <label htmlFor="task-due-date" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Due Date <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <Input
                  type="date"
                  id="task-due-date"
                  aria-invalid={Boolean(errors.dueDate)}
                  aria-describedby={errors.dueDate ? "task-due-date-error" : undefined}
                  value={formData.dueDate}
                  onChange={(e) =>
                    setFormData({ ...formData, dueDate: e.target.value })
                  }
                  className={`rounded-xl h-10 border-border/60 bg-background/50 focus-visible:ring-offset-0 focus-visible:ring-1 ${
                    errors.dueDate ? "border-destructive focus-visible:ring-destructive" : ""
                  }`}
                />
              </div>
              {errors.dueDate && (
                <p id="task-due-date-error" className="text-xs text-destructive flex items-center gap-1 font-medium mt-1">
                  <AlertCircle className="size-3.5" />
                  {errors.dueDate}
                </p>
              )}
            </div>
          </div>

          {/* Footer actions */}
          <DialogFooter className="gap-2 sm:gap-0 pt-4 border-t border-border/40">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-xl h-10 text-xs font-semibold"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-xl h-10 text-xs font-semibold px-5"
            >
              {mode === "create" ? "Create Task" : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default TaskModal
