import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { ApplicantLandingPage } from './pages/ApplicantLandingPage';
import { ApplicationForm } from './pages/ApplicationForm';
import { StudentDashboard } from './pages/StudentDashboard';
import { TeacherDashboard } from './pages/TeacherDashboard';
import { ApplicantDashboard } from './pages/ApplicantDashboard';
import { StaffDashboard } from './pages/StaffDashboard';
import { CoursesPage } from './pages/CoursesPage';
import { GradesPage } from './pages/GradesPage';
import { SchedulePage } from './pages/SchedulePage';
import { FinancesPage } from './pages/FinancesPage';
import { ProfilePage } from './pages/ProfilePage';
import { FacultySelection } from './pages/FacultySelection';
import { FacultiesPage } from './pages/FacultiesPage';
import { User, UserRole } from './types';

type PublicView = 'home' | 'applicant-landing' | 'auth' | 'application-form' | 'faculty-selection' | 'faculties';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [publicView, setPublicView] = useState<PublicView>('home');
  const [hideApplicantInAuth, setHideApplicantInAuth] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState<string | null>(null);
  const [applicantName, setApplicantName] = useState<string | null>(null);

  const handleLogin = (role: UserRole, faculty?: string, name?: string) => {
    const mockUser: User = {
      id: '1',
      name: name || (role === 'Applicant' && applicantName ? applicantName : 'Alex Rivera'),
      email: 'alex.rivera@itu.edu',
      role: role,
    };
    if (faculty) {
      setSelectedFaculty(faculty);
    }
    setUser(mockUser);
    setIsAuthenticated(true);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setPublicView('home');
    setHideApplicantInAuth(false);
  };

  const handleRoleChange = (role: UserRole) => {
    if (user) {
      setUser({ ...user, role });
      setActiveTab('dashboard');
    }
  };

  if (!isAuthenticated) {
    switch (publicView) {
      case 'home':
        return (
          <HomePage 
            onApply={() => setPublicView('applicant-landing')} 
            onExploreFaculties={() => setPublicView('faculties')}
          />
        );
      case 'faculties':
        return <FacultiesPage onBack={() => setPublicView('home')} />;
      case 'applicant-landing':
        return (
          <ApplicantLandingPage 
            onLogin={() => {
              setHideApplicantInAuth(true);
              setPublicView('auth');
            }} 
            onBack={() => setPublicView('home')}
            onBeginApplication={() => setPublicView('application-form')}
          />
        );
      case 'application-form':
        return (
          <ApplicationForm 
            onBack={() => setPublicView('applicant-landing')}
            onSubmit={(data) => {
              setApplicantName(data.name);
              setPublicView('faculty-selection');
            }}
          />
        );
      case 'faculty-selection':
        return (
          <FacultySelection 
            onSelect={(faculty) => handleLogin('Applicant', faculty)}
          />
        );
      case 'auth':
        return <AuthPage onLogin={handleLogin} hideApplicant={hideApplicantInAuth} />;
      default:
        return <HomePage onApply={() => setPublicView('applicant-landing')} />;
    }
  }

  const renderContent = () => {
    // Handle universal pages first
    switch (activeTab) {
      case 'courses':
        return <CoursesPage />;
      case 'grades':
        return <GradesPage />;
      case 'schedule':
        return <SchedulePage user={user!} />;
      case 'finances':
        return <FinancesPage />;
      case 'profile':
        return <ProfilePage user={user!} />;
      case 'dashboard':
        // Role-specific dashboards
        switch (user?.role) {
          case 'Student':
            return <StudentDashboard />;
          case 'Teacher':
            return <TeacherDashboard />;
          case 'Applicant':
            return <ApplicantDashboard initialFaculty={selectedFaculty} user={user!} />;
          default:
            return <StaffDashboard role={user?.role as UserRole} />;
        }
      default:
        // Fallback for staff-only tabs that aren't implemented yet
        return (
          <div className="flex flex-col items-center justify-center py-40 text-center space-y-4">
            <div className="w-16 h-16 rounded-full border-2 border-itu-cyan border-t-transparent animate-spin" />
            <p className="text-itu-cyan/40 font-mono tracking-widest">INITIALIZING_MODULE: {activeTab.toUpperCase()}...</p>
          </div>
        );
    }
  };

  return (
    <Layout 
      user={user!} 
      onLogout={handleLogout} 
      onRoleChange={handleRoleChange}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {renderContent()}
    </Layout>
  );
}
