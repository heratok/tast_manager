# 📋 Task Manager Pro

A modern and complete web application for task management built with React, TypeScript and Tailwind CSS. Designed to help users organize, track and complete their tasks efficiently.

## ✨ Key Features

### 🎯 Task Management
- **Create tasks** with title, description, priority and due date
- **Edit and delete** existing tasks
- **Organization by status**: Todo, In Progress, Done
- **Priority system**: Low, Medium, High
- **Advanced search and filtering** of tasks

### 📊 Interactive Dashboard
- **Real-time statistics**: Total, completed, in progress, pending, overdue
- **Priority chart**: Visualization with Chart.js
- **Executive summary**: Key productivity metrics
- **Recent tasks preview**

### 🎨 Complete Customization
- **5 color themes**: Blue, Green, Purple, Red, Orange
- **Dark/Light mode** with automatic persistence
- **Responsive interface** for mobile, tablet and desktop
- **Saved configuration** in localStorage

### 🔔 Notification System
- **Automatic notifications** for CRUD operations
- **Notification types**: Success, error, warning, information
- **Auto-dismiss** after configurable time
- **Smart positioning** in the interface

### 📱 Modern Interface
- **Kanban design** with drag & drop
- **Intuitive navigation** with sidebar
- **Smooth animations** and transitions
- **Complete accessibility** with ARIA labels

## 🚀 Technologies Used

### Frontend
- **React 19** - Main framework
- **TypeScript** - Static typing
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Chart.js + react-chartjs-2** - Interactive charts

### State and Persistence
- **React Context** - Global state management
- **localStorage** - Data persistence
- **Custom Hooks** - Reusable logic

### Development
- **ESLint** - Linting and code quality
- **PostCSS** - CSS processing
- **Autoprefixer** - Browser compatibility

## 📋 Prerequisites

- **Node.js** version 16 or higher
- **npm** or **yarn** as package manager
- Modern browser with ES6+ support

## 🛠️ Installation and Execution

### 1. Clone the repository
```bash
git clone <repository-url>
cd task-manager-pro
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run in development mode
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### 4. Build for production
```bash
npm run build
```

### 5. Production preview
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/           # React Components
│   ├── Dashboard.tsx    # Main page with statistics
│   ├── KanbanBoard.tsx  # Main Kanban board
│   ├── Settings.tsx     # Settings page
│   ├── Navbar.tsx       # Top navigation bar
│   ├── Sidebar.tsx      # Sidebar navigation
│   ├── FilterBar.tsx    # Filter and search bar
│   ├── TaskBoard.tsx    # Task board with drag & drop
│   ├── TaskModal.tsx    # Modal for create/edit tasks
│   ├── NotificationContainer.tsx # Notification system
│   └── Main.tsx         # Welcome page
├── context/             # Context providers
│   ├── ThemeContext.tsx # Theme and color management
│   └── NotificationContext.tsx # Notification management
├── hooks/               # Custom hooks
│   ├── useTaskManager.ts # Task CRUD management
│   ├── useTaskFilters.ts # Filtering logic
│   └── useTheme.ts      # Theme hook
├── App.tsx              # Main component
├── App.css              # Global styles
├── index.css            # Base CSS and variables
└── main.tsx            # Entry point
```

## 🎮 How to Use the Application

### Task Management
1. **Create task**: Click "New Task" in the Kanban Board
2. **Edit task**: Click the edit icon on any task
3. **Move task**: Drag and drop between columns (Todo → In Progress → Done)
4. **Delete task**: Confirm deletion in the edit modal

### Customization
1. **Change theme**: Go to Settings → Theme Color
2. **Dark mode**: Settings → Appearance → Toggle
3. **Changes are saved automatically**

### Search and Filters
- **Search**: Use the search bar in the Kanban Board
- **Filter by priority**: Select in the Priority dropdown
- **Filter by date**: Choose options in Due Date
- **Clear filters**: "Clear" button when filters are active

## 📊 Advanced Features

### Notification System
- Appear automatically when creating, editing or deleting tasks
- Positioned in the top right corner
- Auto-dismiss after 5 seconds
- Can be closed manually

### Interactive Dashboard
- **Updated statistics**: Recalculated in real time
- **Dynamic chart**: Shows priority distribution
- **Productivity metrics**: Completion rate, active tasks, etc.

### Data Persistence
- All tasks are saved in localStorage
- Theme and dark mode preferences are maintained
- Data persists between browser sessions

## 🔧 Available Scripts

```bash
npm run dev      # Starts development server
npm run build    # Builds for production
npm run preview  # Preview production build
npm run lint     # Runs ESLint
```

## 🌟 Highlighted Features

- **Responsive Design**: Works perfectly on mobile, tablet and desktop
- **Accessibility**: ARIA labels, keyboard navigation, proper contrast
- **Performance**: Optimized with Vite, lazy loading, and code splitting
- **Modern UX**: Smooth animations, visual feedback, micro-interactions
- **Type Safety**: Complete TypeScript for better development and maintenance

## 📝 License

This project is under the MIT License. See the `LICENSE` file for more details.

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you find any issues or have suggestions, please open an issue in the repository.

---

**Developed with ❤️ using React, TypeScript and Tailwind CSS**
