import React from "react"
import type { Notification } from "../context/NotificationContext"
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface NotificationItemProps {
  notification: Notification;
  onClose: (id: string) => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onClose,
}) => {
  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="size-5 text-emerald-500" />
      case "error":
        return <AlertCircle className="size-5 text-rose-500" />
      case "warning":
        return <AlertTriangle className="size-5 text-amber-500" />
      case "info":
      default:
        return <Info className="size-5 text-blue-500" />
    }
  }

  const getBackgroundColor = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return "bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/5 dark:shadow-none"
      case "error":
        return "bg-rose-500/10 border-rose-500/20 shadow-rose-500/5 dark:shadow-none"
      case "warning":
        return "bg-amber-500/10 border-amber-500/20 shadow-amber-500/5 dark:shadow-none"
      case "info":
      default:
        return "bg-blue-500/10 border-blue-500/20 shadow-blue-500/5 dark:shadow-none"
    }
  }

  return (
    <motion.div
      role={notification.type === "error" ? "alert" : "status"}
      aria-live={notification.type === "error" ? "assertive" : "polite"}
      layout
      initial={{ opacity: 0, y: -15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 350, damping: 28 }}
      className={`w-full max-w-sm overflow-hidden rounded-2xl border bg-card/95 backdrop-blur-md p-4 shadow-lg pointer-events-auto flex items-start gap-3 ${getBackgroundColor(
        notification.type
      )}`}
    >
      <div className="shrink-0 mt-0.5">{getIcon(notification.type)}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-foreground leading-snug">
          {notification.title}
        </p>
        {notification.message && (
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
            {notification.message}
          </p>
        )}
      </div>
      <button
        onClick={() => onClose(notification.id)}
        aria-label={`Dismiss notification: ${notification.title}`}
        className="shrink-0 size-11 rounded-lg p-2 text-muted-foreground/60 hover:text-foreground hover:bg-muted transition-colors outline-none"
      >
        <span className="sr-only">Close</span>
        <X className="size-3.5" />
      </button>
    </motion.div>
  )
}

interface NotificationContainerProps {
  notifications: Notification[];
  onClose: (id: string) => void;
}

export const NotificationContainer: React.FC<NotificationContainerProps> = ({
  notifications,
  onClose,
}) => {
  return (
    <div aria-label="Notifications" className="fixed inset-x-4 bottom-4 z-50 flex w-auto max-w-sm flex-col items-stretch gap-3 pointer-events-none sm:left-auto sm:right-4 sm:items-end">
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onClose={onClose}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
