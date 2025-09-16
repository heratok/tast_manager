import React from "react";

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
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "tasks", label: "My Tasks", icon: "📝" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  const handleLinkClick = (linkId: string) => {
    setActiveLink(linkId);
    // Close sidebar on mobile after selecting a link
    if (window.innerWidth < 768) {
      toggleSidebar();
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-gray-800 dark:bg-gray-900 text-white w-64 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50 md:translate-x-0 md:static md:inset-0`}
      >
        <div className="p-4">
          <h2 className="text-lg font-bold mb-6 text-blue-400">Navigation</h2>
          <ul className="space-y-2">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full text-left flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    activeLink === item.id
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-700 dark:hover:bg-gray-800 text-gray-300 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
