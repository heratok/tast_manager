import React, { useState, useEffect } from "react";

const PersistenceTest: React.FC = () => {
  const [storageData, setStorageData] = useState<string>("");

  const checkLocalStorage = () => {
    try {
      const data = localStorage.getItem("kanban-tasks");
      setStorageData(data || "No data found");
    } catch {
      setStorageData("Error accessing localStorage");
    }
  };

  const clearLocalStorage = () => {
    try {
      localStorage.removeItem("kanban-tasks");
      setStorageData("Storage cleared");
    } catch {
      setStorageData("Error clearing localStorage");
    }
  };

  useEffect(() => {
    checkLocalStorage();
  }, []);

  return (
    <div className="fixed bottom-4 right-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 max-w-sm">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
        Persistence Test
      </h3>
      <div className="text-xs text-gray-600 dark:text-gray-400 mb-3">
        localStorage data:{" "}
        {storageData.length > 50
          ? storageData.substring(0, 50) + "..."
          : storageData}
      </div>
      <div className="flex space-x-2">
        <button
          onClick={checkLocalStorage}
          className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Check Storage
        </button>
        <button
          onClick={clearLocalStorage}
          className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
        >
          Clear Storage
        </button>
      </div>
    </div>
  );
};

export default PersistenceTest;
