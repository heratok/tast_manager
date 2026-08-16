import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Settings from "./components/Settings";
import KanbanBoard from "./components/KanbanBoard";
import { NotificationContainer } from "./components/NotificationContainer";
import { NotificationProvider } from "./context/NotificationContext";
import { ThemeProvider } from "./context/ThemeContext";
import { MotionConfig } from "framer-motion";
import { useNotifications } from "./hooks/useNotifications";

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("dashboard");

  const { notifications, removeNotification } = useNotifications();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Render different content based on active link
  const renderContent = () => {
    switch (activeLink) {
      case "tasks":
        return <KanbanBoard />;
      case "dashboard":
        return <Dashboard />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="h-screen flex flex-col bg-background text-foreground transition-colors duration-300 overflow-hidden">
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          isOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          activeLink={activeLink}
          setActiveLink={setActiveLink}
        />
        <main className="flex-1 flex flex-col min-w-0 overflow-auto">
          {renderContent()}
        </main>
      </div>
      <NotificationContainer
        notifications={notifications}
        onClose={removeNotification}
      />
    </div>
    </MotionConfig>
  );
}

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;
