import React from "react"
import { LayoutDashboard, ListTodo, Settings as SettingsIcon, X } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "./ui/button"

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
  activeLink: string;
  setActiveLink: (link: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  toggleSidebar,
  activeLink,
  setActiveLink,
}) => {
  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "tasks", label: "My Tasks", icon: ListTodo },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ]

  const handleLinkClick = (linkId: string) => {
    setActiveLink(linkId)
    if (window.innerWidth < 768) {
      toggleSidebar()
    }
  }

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleSidebar}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-card border-r border-border/40 w-64 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50 md:translate-x-0 md:static md:inset-y-0`}
      >
        <div className="flex h-full flex-col justify-between p-4">
          <div className="space-y-6">
            {/* Mobile Header with Close button */}
            <div className="flex items-center justify-between md:hidden">
              <span className="font-bold text-lg text-primary">
                Navigation
              </span>
              <Button
                variant="ghost"
                size="icon"
                 onClick={toggleSidebar}
                 aria-label="Close navigation"
                 className="size-11 rounded-lg"
              >
                <X className="size-4" />
              </Button>
            </div>

            {/* Section label for elegance */}
            <div className="hidden md:block py-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80 px-3">
                Workspace
              </p>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-1.5">
              {navigationItems.map((item) => {
                const IconComponent = item.icon
                const isActive = activeLink === item.id

                return (
                  <button
                    key={item.id}
                    onClick={() => handleLinkClick(item.id)}
                    className={`relative w-full text-left flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group outline-none ${
                      isActive
                        ? "text-primary-foreground font-semibold"
                        : "text-muted-foreground hover:text-foreground font-medium"
                    }`}
                  >
                    {/* Active Background Pill (Framer Motion shared layout animation) */}
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-pill"
                        className="absolute inset-0 bg-primary rounded-xl -z-10 shadow-sm shadow-primary/20"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}

                    <IconComponent
                      className={`size-4.5 transition-transform group-hover:scale-105 ${
                        isActive
                          ? "text-primary-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    />
                    <span className="text-sm">{item.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Footer of Sidebar */}
          <div className="border-t border-border/40 pt-4 pb-2 px-3">
            <div className="flex items-center space-x-3">
              <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-xs text-primary">
                H
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-foreground truncate">
                  Héctor
                </p>
                <p className="text-[10px] text-muted-foreground truncate">
                  Personal Account
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
