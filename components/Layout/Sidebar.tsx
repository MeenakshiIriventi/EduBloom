
import React from 'react';
import './Sidebar.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { User } from '../../types'; // Import User type
import { HomeIcon, BookOpenIcon, VideoCameraIcon, ClockIcon, ChatBubbleLeftEllipsisIcon, ChartBarIcon, UserCircleIcon, ArrowLeftOnRectangleIcon, PresentationChartLineIcon } from '@heroicons/react/24/outline';

interface SidebarProps {
  onLogout: () => void;
  currentUser: User | null; // Add currentUser prop
}

const Sidebar: React.FC<SidebarProps> = ({ onLogout, currentUser }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/login');
  };

  const studentNavItems = [
    { to: "/", icon: HomeIcon, label: "Home" },
    { to: "/assignments", icon: BookOpenIcon, label: "Assignments" },
    { to: "/live-class", icon: VideoCameraIcon, label: "Live Class" },
    { to: "/recordings", icon: VideoCameraIcon, label: "Recordings" },
    { to: "/productivity-timer", icon: ClockIcon, label: "Productivity Timer" },
    { to: "/chat", icon: ChatBubbleLeftEllipsisIcon, label: "Chat Room" },
    { to: "/dashboard", icon: ChartBarIcon, label: "Analytics" },
    { to: "/profile", icon: UserCircleIcon, label: "Profile" },
  ];

  const teacherNavItems = [
    { to: "/teacher/dashboard", icon: PresentationChartLineIcon, label: "Teacher Dashboard" },
    // Example teacher routes - these components would need to be created
    // { to: "/teacher/students", icon: UsersIcon, label: "Manage Students" },
    // { to: "/teacher/assignments-mgt", icon: BookOpenIcon, label: "Manage Assignments" },
    // { to: "/teacher/settings", icon: CogIcon, label: "Settings" },
     { to: "/profile", icon: UserCircleIcon, label: "Profile" }, // Teachers might also have a profile
  ];

  const navItems = currentUser?.role === 'teacher' ? teacherNavItems : studentNavItems;

  return (
    <div className="sidebar-container">
      <div className="sidebar-header">
        <h1 className="text-3xl font-extrabold">ProductiPlant</h1>
        {currentUser && <p className="text-sm mt-1 capitalize">Welcome, {currentUser.username}!</p>}
      </div>
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar-link flex items-center px-4 py-3 rounded-lg transition-colors duration-150 ${
                isActive ? 'bg-green-500 text-white font-semibold' : 'text-green-200 hover:bg-green-600 hover:text-white'
              }`
            }
            end={item.to === "/"} // Ensure exact match for home to avoid matching all routes
          >
            <item.icon className="h-6 w-6 mr-3" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-logout">
        <button
          onClick={handleLogoutClick}
          className="flex items-center w-full px-4 py-3 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors duration-150"
        >
          <ArrowLeftOnRectangleIcon className="h-6 w-6 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
