import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, Link, useNavigate } from 'react-router-dom';
import { QuizProvider, useQuiz } from './modules/student/QuizContext';

// ====== TEACHER DASHBOARD MODULES ======
import Sidebar from './modules/teacher/Sidebar';
import DailyAttendanceView from './modules/teacher/DailyAttendanceView';
import MonthlyReportView from './modules/teacher/MonthlyReportView';
import Dashboard from './modules/teacher/Dashboard';
import UserList from './modules/teacher/UserList';
import StudentDetails from './modules/teacher/StudentDetails';
import ParentDetails from './modules/teacher/ParentDetails';
import StudentResults from './modules/teacher/StudentResults';
import StudentDetail from './modules/teacher/StudentDetail';

// ====== HOME MODULES ======
import Navbar from './modules/home/Navbar';
import HeroSection from './modules/home/HeroSection';
import Features from './modules/home/Features';
import Courses from './modules/home/Courses';
import CourseDetail from './modules/home/CourseDetails';
import HowItWorks from './modules/home/HowItWorks';
import Pricing from './modules/home/Pricing';
import Testimonials from './modules/home/Testimonials';
import AppDownload from './modules/home/AppDownload';
import Footer from './modules/home/Footer';
import FAQs from './modules/home/FAQs';
import Contact from './modules/home/Contact';
import FreeDemo from './modules/home/FreeDemo';
import FloatingChatBot from './modules/home/FloatingChatBot';
import AIDemo from './modules/home/AIDemo';

// ====== AUTH MODULES ======
import Login from './modules/login/Login';
import Signup from './modules/login/Signup';
import ForgotPassword from './modules/login/ForgotPassword';

// ====== STUDENT MODULES ======
import Navbarrr from './modules/student/Navbarrr';
import Home1 from './modules/student/Home1';
import Learn from './modules/student/Learn';
import LessonPage from './modules/student/LessonPage';
import Practice from './modules/student/Practice';
import Career from './modules/student/Career';
import Chatbox from './modules/student/Chatbox';
import Quizzes from './modules/student/Quizzes';
import Recordings from './modules/student/Recordings';
import QuickPractice from './modules/student/QuickPractice';
import MockTest from './modules/student/MockTest';
import UserDetailsPage from './modules/student/UserDetailsPage';
import StudyRoom from './modules/student/StudyRoom';

// ====== PRACTICE & MOCK TEST MODULES ======
import PracticeSubjectPage from './modules/student/PracticeSubjectPage';
import PracticeQuestionPage from './modules/student/PracticeQuestionPage';
import MockTestSubjectPage from './modules/student/MockTestSubjectPage';
import MockTestQuestionsPage from './modules/student/MockTestQuestionsPage';
import MockTestSyllabus from './modules/student/MockTestSyllabus';

// ====== QUIZ TEST PAGE ======
import QuizTestPage from './modules/student/QuizTestPage';

// ====== PARENT MODULES ======
import ParentDashboard from './modules/parent/ParentDashboard';
import Attendance from './modules/parent/Attendance';
import ChildProfile from './modules/parent/ChildProfile';
import Fees from './modules/parent/Fees';
import HomeWork from './modules/parent/HomeWork';
import MockTestReports from './modules/parent/MockTestReports';
import Progress from './modules/parent/Progress';
import StudyPlanner from './modules/parent/StudyPlanner';

import './modules/parent/styles.css';

// ====== PROTECTED ROUTES ======
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('userToken');
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const RoleRoute = ({ children, requiredRole }) => {
  const userRole = localStorage.getItem('userRole');
  if (!userRole) return <Navigate to="/login" replace />;
  return userRole === requiredRole ? children : <Navigate to="/unauthorized" replace />;
};

// ====== MAIN APP COMPONENT ======
function App() {
  const location = useLocation();
  const { isQuizActive } = useQuiz();
  const navigate = useNavigate();

  // ===== TEACHER DASHBOARD STATE =====
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleViewStudentDetails = (student) => {
    setSelectedStudent(student);
    setCurrentView('studentDetail');
  };

  const handleBackToResults = () => {
    setSelectedStudent(null);
    setCurrentView('results');
  };

  const teacherViews = {
    dashboard: <Dashboard currentTime={currentTime} />,
    daily: <DailyAttendanceView currentTime={currentTime} />,
    monthly: <MonthlyReportView />,
    userlist: <UserList onViewChange={setCurrentView} />,
    students: <StudentDetails onViewChange={() => setCurrentView('results')} />,
    parents: <ParentDetails />,
    results: <StudentResults onViewStudentDetails={handleViewStudentDetails} />,
    studentDetail: selectedStudent
      ? <StudentDetail selectedStudent={selectedStudent} onBack={handleBackToResults} />
      : <StudentResults onViewStudentDetails={handleViewStudentDetails} />
  };

  // ===== PAGE CONDITIONS =====
  const hideNavbarFooter = [
    '/login', '/signup', '/forgot-password', '/unauthorized', '/profile', '/user-details'
  ].includes(location.pathname);

  const isStudentPage = [
    '/learn', '/practice', '/career', '/study-room', '/student/dashboard', '/lesson',
    '/practice-subject', '/mock-test', '/practice-questions', '/mock-test-questions',
    '/learn/quizzes', '/learn/recordings', '/quick-practice', '/quiz-test'
  ].some(path => location.pathname.startsWith(path));

  const isParentPage = location.pathname.startsWith('/parent');
  const isTeacherPage = location.pathname.startsWith('/teacher');
  const hideStudentNavbar = ['/quick-practice', '/profile', '/user-details']
    .some(path => location.pathname.startsWith(path));

  const isMockTestPage = ['/mock-test', '/mock-test-questions', '/quiz-test']
    .some(path => location.pathname.startsWith(path));

  // ===== MAIN RETURN =====
  return (
    <QuizProvider>
      <div className="app-container">
        {/* HOME NAVBAR */}
        {!hideNavbarFooter && !isStudentPage && !isParentPage && !isTeacherPage && <Navbar />}

        {/* STUDENT NAVBAR */}
        {isStudentPage && !hideStudentNavbar && <Navbarrr />}

        {/* TEACHER DASHBOARD VIEW */}
        {isTeacherPage && (
          <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
            <Sidebar
              isOpen={sidebarOpen}
              onToggle={() => setSidebarOpen(!sidebarOpen)}
              currentView={currentView}
              onViewChange={setCurrentView}
              currentTime={currentTime}
            />
            <main
              style={{
                marginLeft: sidebarOpen ? '280px' : '80px',
                transition: 'margin-left 0.3s ease',
                minHeight: '100vh',
                backgroundColor: '#F4F8FB',
                padding: '20px',
              }}
            >
              {teacherViews[currentView] || teacherViews.dashboard}
            </main>
          </div>
        )}

        {/* MAIN ROUTES */}
        <Routes>
          {/* HOME ROUTES */}
          <Route path="/" element={<>
            <HeroSection />
            <Features />
            <Courses />
            <HowItWorks />
            <Pricing />
            <FloatingChatBot />
            <Testimonials />
            <AppDownload />
          </>} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/app-download" element={<AppDownload />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/free-demo" element={<FreeDemo />} />
          <Route path="/ai-demo" element={<AIDemo />} />

          {/* AUTH ROUTES */}
          <Route path="/login" element={<LoginWrapper />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/unauthorized" element={
            <div className="unauthorized-page text-center mt-5">
              <h1>401 - Unauthorized Access</h1>
              <p>You don't have permission to access this page.</p>
              <Link to="/" className="btn btn-primary mt-3">Return Home</Link>
            </div>
          } />

          {/* STUDENT ROUTES */}
          <Route path="/student/*" element={
            <ProtectedRoute>
              <RoleRoute requiredRole="student"><Home1 /></RoleRoute>
            </ProtectedRoute>
          } />

          {/* PARENT ROUTES */}
          <Route path="/parent/*" element={
            <ProtectedRoute>
              <RoleRoute requiredRole="parent"><ParentDashboard /></RoleRoute>
            </ProtectedRoute>
          } />

          {/* TEACHER ROUTES */}
          <Route path="/teacher/*" element={
            <ProtectedRoute>
              <RoleRoute requiredRole="teacher">
                {/* Layout handled globally above */}
                <></>
              </RoleRoute>
            </ProtectedRoute>
          } />

          {/* CATCH-ALL */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* FOOTER */}
        {!hideNavbarFooter && !isStudentPage && !isParentPage && !isTeacherPage && <Footer />}

        {/* STUDENT CHATBOX */}
        {isStudentPage && !hideStudentNavbar && !isMockTestPage && (
          <div className="student-chatbox-container">
            <Chatbox />
          </div>
        )}
      </div>
    </QuizProvider>
  );
}

// ===== LOGIN WRAPPER =====
const LoginWrapper = () => {
  const navigate = useNavigate();

  const handleLoginSuccess = (role) => {
    if (role === 'teacher') navigate('/teacher/dashboard');
    else if (role === 'student') navigate('/student/dashboard');
    else if (role === 'parent') navigate('/parent/dashboard');
  };

  return <Login onLoginSuccess={handleLoginSuccess} />;
};

export default App;
