import React from "react"
import { useTheme } from "../hooks/useTheme"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Separator } from "./ui/separator"
import type { ThemeColor } from "../context/ThemeContext"
import { Check, Sun, Moon, Palette, Eye, Settings as SettingsIcon } from "lucide-react"
import { motion } from "framer-motion"

interface ThemeOption {
  name: ThemeColor;
  label: string;
  colorClass: string;
  accentClass: string;
}

const themeOptions: ThemeOption[] = [
  {
    name: "blue",
    label: "Ocean Blue",
    colorClass: "bg-blue-600",
    accentClass: "text-blue-600 dark:text-blue-400",
  },
  {
    name: "green",
    label: "Forest Green",
    colorClass: "bg-emerald-600",
    accentClass: "text-emerald-600 dark:text-emerald-400",
  },
  {
    name: "purple",
    label: "Royal Purple",
    colorClass: "bg-purple-600",
    accentClass: "text-purple-600 dark:text-purple-400",
  },
  {
    name: "red",
    label: "Crimson Red",
    colorClass: "bg-rose-600",
    accentClass: "text-rose-600 dark:text-rose-400",
  },
  {
    name: "orange",
    label: "Sunset Orange",
    colorClass: "bg-orange-500",
    accentClass: "text-orange-500 dark:text-orange-400",
  },
]

const Settings: React.FC = () => {
  const { themeColor, setThemeColor, isDarkMode, setIsDarkMode } = useTheme()

  return (
    <div className="flex-1 p-4 md:p-6 bg-background overflow-y-auto">
      <div className="container mx-auto max-w-4xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-1"
        >
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <SettingsIcon className="size-7 text-primary animate-spin-slow" />
            Settings
          </h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Personalize your task manager theme, appearance, and styling preferences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {/* Theme Color Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Palette className="size-4.5 text-primary" />
                  Accent Color
                </CardTitle>
                <CardDescription>
                  Choose a signature color for active links, buttons, and visual highlights
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {themeOptions.map((option) => {
                    const isSelected = themeColor === option.name
                    return (
                      <motion.button
                        key={option.name}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setThemeColor(option.name)}
                        className={`relative p-5 rounded-2xl border-2 text-left flex flex-col items-center justify-center space-y-3 transition-all duration-200 outline-none ${
                          isSelected
                            ? "border-primary bg-primary/5 shadow-md"
                            : "border-border/60 hover:border-border/100 bg-card"
                        }`}
                      >
                        <div className={`size-10 rounded-xl ${option.colorClass} shadow-md flex items-center justify-center`}>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                              <Check className="size-5 text-white stroke-[3px]" />
                            </motion.div>
                          )}
                        </div>
                        <span className={`text-xs font-semibold ${
                          isSelected ? "text-foreground font-bold" : "text-muted-foreground"
                        }`}>
                          {option.label}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Dark Mode Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="size-4.5 text-primary" />
                  Appearance Mode
                </CardTitle>
                <CardDescription>
                  Adjust the layout brightness for optimal comfort during different environments
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-muted/40 p-5 rounded-2xl border border-border/40">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-card border border-border">
                    {isDarkMode ? (
                      <Moon className="size-5 text-indigo-400" />
                    ) : (
                      <Sun className="size-5 text-amber-500" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      {isDarkMode ? "Dark Theme Enabled" : "Light Theme Enabled"}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {isDarkMode
                        ? "Easy on the eyes in low-light environments."
                        : "Bright and clear UI for standard daylight conditions."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <Button
                    variant={isDarkMode ? "outline" : "default"}
                    onClick={() => setIsDarkMode(false)}
                    className="flex-1 sm:flex-initial rounded-xl h-9 text-xs"
                  >
                    <Sun className="mr-1.5 size-3.5" />
                    Light
                  </Button>
                  <Button
                    variant={isDarkMode ? "default" : "outline"}
                    onClick={() => setIsDarkMode(true)}
                    className="flex-1 sm:flex-initial rounded-xl h-9 text-xs"
                  >
                    <Moon className="mr-1.5 size-3.5" />
                    Dark
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Preview Section */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Real-time Component Preview</CardTitle>
                <CardDescription>
                  See how the active accent color fits with interactive elements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Buttons Preview */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Interactive Buttons
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    <Button className="rounded-xl h-9 text-xs">Primary Action</Button>
                    <Button variant="secondary" className="rounded-xl h-9 text-xs">Secondary</Button>
                    <Button variant="outline" className="rounded-xl h-9 text-xs">Outline</Button>
                    <Button variant="destructive" className="rounded-xl h-9 text-xs">Destructive</Button>
                  </div>
                </div>

                <Separator className="bg-border/60" />

                {/* Typography highlight preview */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Typography & Highlights
                  </h4>
                  <div className="p-4 rounded-xl bg-muted/40 border border-border/40 text-sm leading-relaxed text-foreground">
                    This task manager leverages standard design variables. Clickable elements like{" "}
                    <span className="text-primary font-bold underline underline-offset-2 cursor-pointer hover:opacity-85 transition-opacity">
                      links and text inline
                    </span>{" "}
                    will adapt to your accent color instantly.
                  </div>
                </div>

                <Separator className="bg-border/60" />

                {/* Badges preview */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Status Badges & Tags
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    <Badge variant="default" className="text-[10px] uppercase font-bold">Default Accent</Badge>
                    <Badge variant="success" className="text-[10px] uppercase font-bold">Success Tag</Badge>
                    <Badge variant="warning" className="text-[10px] uppercase font-bold">Warning Tag</Badge>
                    <Badge variant="destructive" className="text-[10px] uppercase font-bold">Destructive Tag</Badge>
                    <Badge variant="info" className="text-[10px] uppercase font-bold">Info Tag</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Settings
