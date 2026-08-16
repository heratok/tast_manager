import React from "react"
import { useTheme } from "../hooks/useTheme"
import { Button } from "./ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Sun, Moon, Menu, CheckSquare, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface NavbarProps {
  toggleSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleSidebar }) => {
  const { isDarkMode, setIsDarkMode } = useTheme()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md transition-all duration-200"
    >
      <div className="flex h-14 items-center justify-between px-4 md:px-6">
        {/* Left: App Logo */}
        <div className="flex items-center space-x-3">
          <motion.div
            whileHover={{ scale: 1.05, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/30"
          >
            <CheckSquare className="size-5" />
          </motion.div>
          <div className="flex items-center space-x-2">
            <span className="font-bold text-base md:text-lg text-primary">
              TaskFlow Pro
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
              <Sparkles className="mr-0.5 size-2.5 animate-pulse" />
              v1.0
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-2">
          {/* Theme Toggle Button with animation */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsDarkMode(!isDarkMode)}
             className="relative size-11 rounded-xl hover:bg-muted"
            aria-label="Toggle dark mode"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDarkMode ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, scale: 0, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Sun className="size-5 text-amber-500" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, scale: 0, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Moon className="size-5 text-slate-700" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>

          {/* User Avatar */}
          <motion.div whileHover={{ scale: 1.05 }} className="cursor-pointer">
            <Avatar className="size-8 rounded-xl border border-border">
              <AvatarImage src="" alt="User avatar" />
              <AvatarFallback className="bg-primary/10 text-primary font-bold">
                U
              </AvatarFallback>
            </Avatar>
          </motion.div>

          {/* Mobile Menu Trigger */}
          <Button
            variant="ghost"
            size="icon"
             className="md:hidden size-11 rounded-xl"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </div>
    </motion.header>
  )
}

export default Navbar
