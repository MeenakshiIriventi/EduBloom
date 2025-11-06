
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import LoginPage from './components/Auth/LoginPage';
import RegistrationPage from './components/Auth/RegistrationPage';
import MainDashboard from './components/Dashboard/MainDashboard';
import AssignmentList from './components/Assignments/AssignmentList';
import LiveClassView from './components/Classes/LiveClassView';
import ClassRecordingsList from './components/Classes/ClassRecordingsList';
import ProductivityTimer from './components/Productivity/ProductivityTimer';
import ChatRoom from './components/Chat/ChatRoom';
import AnalyticsDashboard from './components/StudentAnalytics/AnalyticsDashboard';
import UserProfile from './components/Profile/UserProfile';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import TeacherDashboard from './components/Teacher/TeacherDashboard'; // New Teacher Dashboard
import { User, Plant, Quote, Assignment, AssignmentStatus, AppOutletContext } from './types';
import { getDailyQuote } from './services/quoteService';
import { initialPlantState, waterPlantAction, fertilizePlantAction, checkPlantGrowth } from './services/plantService';
import { mockAssignments } from './services/assignmentService';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [plant, setPlant] = useState<Plant>(initialPlantState);
  const [dailyQuote, setDailyQuote] = useState<Quote | null>(null);
  const [assignments, setAssignments] = useState<Assignment[]>(mockAssignments);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as User;
        setCurrentUser(parsedUser);
        if (parsedUser.role === 'student') {
          // Potentially load student-specific plant data from storage if it were persisted per user
          setPlant(prevPlant => checkPlantGrowth(waterPlantAction(prevPlant))); // Simulate login water
        }
      } catch (error) {
        console.error("Failed to parse stored user from localStorage. Clearing it.", error);
        localStorage.removeItem('currentUser');
      }
    }
    setDailyQuote(getDailyQuote());
    setLoadingUser(false);
  }, []);

  const handleLogin = useCallback((user: User) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    if (user.role === 'student') {
      setPlant(prevPlant => checkPlantGrowth(waterPlantAction(prevPlant)));
    }
    // Navigation will be handled by the Navigate components in Routes
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    if (currentUser?.role === 'student') {
        setPlant(initialPlantState); 
    }
  }, [currentUser]);

  const handleFertilizePlant = useCallback(() => {
    if (currentUser?.role === 'student') {
      setPlant(prevPlant => checkPlantGrowth(fertilizePlantAction(prevPlant)));
    }
  }, [currentUser]);
  
  const updateAssignmentStatus = useCallback((id: string, status: AssignmentStatus, grade?: number, feedback?: string) => {
    setAssignments(prev => prev.map(assign => 
      assign.id === id ? { ...assign, status, grade, feedback, submission: status === AssignmentStatus.Done ? assign.submission : undefined, completedDate: status === AssignmentStatus.Done ? new Date().toISOString() : assign.completedDate } : assign
    ));
    if (status === AssignmentStatus.Done && currentUser?.role === 'student') {
        const assignment = assignments.find(a => a.id === id);
        if (assignment && new Date() < new Date(assignment.dueDate)) {
            setPlant(prev => checkPlantGrowth({ ...prev, timelyAssignments: prev.timelyAssignments + 1 }));
        }
    }
  }, [assignments, currentUser]);

  const outletContextValue: AppOutletContext = {
    currentUser: currentUser!, // Assert non-null as ProtectedRoute gates this
    plant,
    dailyQuote,
    assignments,
    handleFertilizePlant,
    updateAssignmentStatus,
    setPlant
  };

  const ProtectedRouteLayout: React.FC = () => {
    const location = useLocation();
    if (!currentUser) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }
  
    return (
      <div className="flex h-screen bg-slate-100">
        <Sidebar onLogout={handleLogout} currentUser={currentUser} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header currentUser={currentUser} currentPath={location.pathname} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 p-6">
            <Outlet context={outletContextValue} />
          </main>
        </div>
      </div>
    );
  };
  
  if (loadingUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        {/* You could put a global loading spinner here */}
        <p>Loading application...</p>
      </div>
    );
  }

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={!currentUser ? <LoginPage onLogin={handleLogin} /> : <Navigate to={currentUser.role === 'teacher' ? "/teacher/dashboard" : "/"} replace />} />
        <Route path="/register" element={!currentUser ? <RegistrationPage onRegister={handleLogin} /> : <Navigate to={currentUser.role === 'teacher' ? "/teacher/dashboard" : "/"} replace />} />
        
        <Route element={<ProtectedRouteLayout />}>
          {/* Student Routes */}
          {currentUser?.role === 'student' && (
            <>
              <Route path="/" element={<MainDashboard />} />
              <Route path="/assignments" element={<AssignmentList />} />
              <Route path="/live-class" element={<LiveClassView />} />
              <Route path="/recordings" element={<ClassRecordingsList />} />
              <Route path="/productivity-timer" element={<ProductivityTimer />} />
              <Route path="/chat" element={<ChatRoom />} />
              <Route path="/dashboard" element={<AnalyticsDashboard />} />
              <Route path="/profile" element={<UserProfile />} />
              {/* If a student tries a teacher path, redirect to student home */}
              <Route path="/teacher/*" element={<Navigate to="/" replace />} />
            </>
          )}

          {/* Teacher Routes */}
          {currentUser?.role === 'teacher' && (
            <>
              <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
              {/* Add other teacher-specific routes here, e.g. /teacher/manage-students */}
              {/* <Route path="/teacher/manage-assignments" element={<AssignmentManagementComponent />} /> */}
              {/* If a teacher is at root or student path, redirect to teacher home */}
              <Route path="/" element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="/assignments" element={<Navigate to="/teacher/dashboard" replace />} /> 
              <Route path="/live-class" element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="/recordings" element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="/productivity-timer" element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="/chat" element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="/dashboard" element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="/profile" element={<Navigate to="/teacher/dashboard" replace />} />
            </>
          )}
        </Route>
        
        <Route path="*" element={
          <Navigate 
            to={!currentUser ? "/login" : (currentUser.role === 'teacher' ? "/teacher/dashboard" : "/")} 
            replace 
          />
        } />
      </Routes>
    </HashRouter>
  );
};

export default App;
