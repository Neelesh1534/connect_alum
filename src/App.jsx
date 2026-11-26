import React, { useContext } from 'react';
import { Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbars';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import RoleSelection from './pages/Login/RoleSelection';
import StudentLogin from './pages/Login/StudentLogin';
import AlumniLogin from './pages/Login/AlumniLogin';
import { StoreContext } from './context/StoreContext';
import Profile from './pages/Profile/Profile';
import Mentorship from './pages/Mentorship/Mentorship';
import Jobs from './pages/Jobs/Jobs';
import Dashboard from './pages/Dashboard/Dashboard';

import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import StudentLayout from './layouts/StudentLayout';
import AlumniLayout from './layouts/AlumniLayout';

import StudentDashboardOverview from './pages/Student/StudentDashboardOverview';
import MentorsBrowser from './pages/Student/MentorsBrowser';
import MessagesView from './pages/Student/MessagesView';
import Appointments from './pages/Student/Appointments';
import StudentEvents from './pages/Student/StudentEvents';
import Internships from './pages/Student/Internships';
import StudentReferrals from './pages/Student/StudentReferrals';
import StudentMockSessions from './pages/Student/StudentMockSessions';

// New Alumni Dashboard Pages
import ProfileSection   from './pages/Alumni/ProfileSection';
import StudentRequests  from './pages/Alumni/StudentRequests';
import Opportunities    from './pages/Alumni/Opportunities';
import Messages         from './pages/Alumni/Messages';
import Events           from './pages/Alumni/Events';
import Analytics        from './pages/Alumni/Analytics';
import Settings              from './pages/Alumni/Settings';
import AlumniAppointments   from './pages/Alumni/AlumniAppointments';
import AlumniReferrals   from './pages/Alumni/AlumniReferrals';
import AlumniMockSessions from './pages/Alumni/AlumniMockSessions';
import Notifications from './pages/Notifications/Notifications';

import { Toaster } from 'react-hot-toast';

const App = () => {
  const { setShowLogin } = useContext(StoreContext);

  return (
    <main>
      <Toaster position="top-right" />
      <div className='app'>
        <Routes>
          {/* Public Layout Header/Footer */}
          <Route element={
            <div className="flex flex-col min-h-screen">
              <Navbar setShowLogin={setShowLogin} />
              <div className="flex-1">
                <Outlet />
              </div>
              <Footer />
            </div>
          }>
            {/* Landing & Login Routes wrapped in PublicRoute (redirects logged-in users to their dashboard) */}
            <Route path="/" element={<PublicRoute><Home /></PublicRoute>} />
            <Route path="/login" element={<PublicRoute><RoleSelection /></PublicRoute>} />
            <Route path="/login/student" element={<PublicRoute><StudentLogin /></PublicRoute>} />
            <Route path="/login/alumni" element={<PublicRoute><AlumniLogin /></PublicRoute>} />

            {/* Other general public routes */}
            <Route path="/profile" element={<Profile />} />
            <Route path="/alumni-discovery" element={<MentorsBrowser />} />
          </Route>

          {/* Protected Student Routes */}
          <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><StudentLayout /></ProtectedRoute>}>
            <Route index element={<StudentDashboardOverview />} />
            <Route path="dashboard"     element={<StudentDashboardOverview />} />
            <Route path="opportunities" element={<Jobs />} />
            <Route path="internships"   element={<Internships />} />
            <Route path="mentors"       element={<MentorsBrowser />} />
            <Route path="referrals"     element={<StudentReferrals />} />
            <Route path="mock-sessions" element={<StudentMockSessions />} />
            <Route path="messages"      element={<MessagesView />} />
            <Route path="appointments"  element={<Appointments />} />
            <Route path="events"        element={<StudentEvents />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="*"             element={<Navigate to="/student/dashboard" replace />} />
          </Route>

          {/* Protected Alumni Routes */}
          <Route path="/alumni" element={<ProtectedRoute allowedRoles={['alumni']}><AlumniLayout /></ProtectedRoute>}>
            <Route index                   element={<Dashboard />} />
            <Route path="dashboard"        element={<Dashboard />} />
            <Route path="profile"          element={<ProfileSection />} />
            <Route path="requests"         element={<StudentRequests />} />
            <Route path="referrals"        element={<AlumniReferrals />} />
            <Route path="mock-sessions"    element={<AlumniMockSessions />} />
            <Route path="opportunities"    element={<Opportunities />} />
            <Route path="messages"         element={<Messages />} />
            <Route path="events"           element={<Events />} />
            <Route path="analytics"        element={<Analytics />} />
            <Route path="settings"         element={<Settings />} />
            <Route path="appointments"     element={<AlumniAppointments />} />
            <Route path="notifications"    element={<Notifications />} />
            {/* Legacy routes kept for backward compat */}
            <Route path="post-opportunity" element={<Opportunities />} />
            <Route path="*"                element={<Navigate to="/alumni/dashboard" replace />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </main>
  );
};

export default App;
