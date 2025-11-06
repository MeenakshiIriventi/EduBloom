import React from 'react';
import { User } from '../../types';
import { BellIcon, UserCircleIcon } from '@heroicons/react/24/outline';

interface HeaderProps {
  currentUser: User | null;
  currentPath: string;
}

const getPathTitle = (path: string, role?: 'student' | 'teacher'): string => {
  if (role === 'teacher') {
    if (path.startsWith('/teacher/dashboard')) return 'Teacher Dashboard';
    if (path.startsWith('/profile')) return 'Profile';
    // Add more teacher paths here
    return 'Teacher Portal';
  }
  // Student paths
  if (path === '/') return 'Student Dashboard';
  if (path.startsWith('/assignments')) return 'Assignments';
  if (path.startsWith('/live-class')) return 'Live Class';
  if (path.startsWith('/recordings')) return 'Class Recordings';
  if (path.startsWith('/productivity-timer')) return 'Productivity Timer';
  if (path.startsWith('/chat')) return 'Chat Room';
  if (path.startsWith('/dashboard')) return 'Student Analytics';
  if (path.startsWith('/profile')) return 'Profile';
  return 'EduBloom';
};


const Header: React.FC<HeaderProps> = ({ currentUser, currentPath }) => {
  const pageTitle = getPathTitle(currentPath, currentUser?.role);
  return (
    <header className="bg-gradient-to-r from-white via-gray-50 to-white shadow-xl p-6 flex justify-between items-center border-b-2 border-emerald-200/50 backdrop-blur-sm">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-lg">E</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent">{pageTitle}</h2>
          <p className="text-sm text-gray-500">Welcome back, {currentUser?.username || 'User'}!</p>
        </div>
      </div>
      <div className="flex items-center space-x-6">
        <button className="relative p-3 bg-gray-100 hover:bg-emerald-100 rounded-xl transition-all duration-300 hover:scale-110 shadow-md hover:shadow-lg group">
          <BellIcon className="h-6 w-6 text-gray-600 group-hover:text-emerald-600 transition-colors duration-300" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        {currentUser && (
          <div className="flex items-center space-x-3 bg-gradient-to-r from-gray-100 to-gray-200 px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-sky-500 rounded-lg flex items-center justify-center shadow-inner">
              <UserCircleIcon className="h-6 w-6 text-white" />
            </div>
            <div className="hidden md:block">
              <span className="text-gray-800 font-semibold text-sm">{currentUser.username}</span>
              <p className="text-gray-500 text-xs capitalize">{currentUser.role}</p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
