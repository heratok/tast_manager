import { createContext } from "react"
import type { Notification } from "./NotificationContext"

export type NotificationContextType = {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, "id">) => void
  removeNotification: (id: string) => void
  clearAllNotifications: () => void
}

export const NotificationContext = createContext<NotificationContextType | undefined>(undefined)
