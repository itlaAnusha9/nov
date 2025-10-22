import React, { useState, useEffect } from 'react';
import Header from './Header';
import StudentList from './StudentList';
import StudentDetail from './StudentDetail';
import ExportModal from './ExportModel';

import AnalyticsView from './AnalyticsView';

const StudentResults = ({ onViewStudentDetails }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showExportConfirm, setShowExportConfirm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [currentView, setCurrentView] = useState('list');
  const [isMobile, setIsMobile] = useState(false);

  // Mock student data - Updated with Indian names to match StudentDetails
  const studentsData = [
    {
      id: 1, initials: "AS", name: "Aarav Sharma", email: "aarav.sharma@gmail.com",
      enrollmentDate: "2024-01-15", course: "Mathematics", avatarColor: "avatar-blue",
      subjects: {
        mathematics: { score: 85, total: 100, status: "complete", timeSpent: "45 mins" },
        english: { score: 92, total: 100, status: "complete", timeSpent: "40 mins" },
        socialStudies: { score: 88, total: 100, status: "complete", timeSpent: "55 mins" },
        science: { score: 78, total: 100, status: "complete", timeSpent: "50 mins" },
        computer: { score: 95, total: 100, status: "complete", timeSpent: "35 mins" }
      },
      quiz: { status: "complete", score: 85, total: 100, timeSpent: "45 mins", date: "2024-03-15", attempts: 1 },
      mocktest: { status: "pending" }
    },
    {
      id: 2, initials: "VP", name: "Vihaan Patel", email: "vihaan.patel@yahoo.com",
      enrollmentDate: "2024-01-20", course: "Physics", avatarColor: "avatar-blue",
      subjects: {
        mathematics: { score: 92, total: 100, status: "complete", timeSpent: "38 mins" },
        english: { score: 88, total: 100, status: "complete", timeSpent: "48 mins" },
        socialStudies: { score: 76, total: 100, status: "complete", timeSpent: "52 mins" },
        science: { score: 85, total: 100, status: "complete", timeSpent: "48 mins" },
        computer: { score: 90, total: 100, status: "complete", timeSpent: "32 mins" }
      },
      quiz: { status: "complete", score: 92, total: 100, timeSpent: "38 mins", date: "2024-03-16", attempts: 1 },
      mocktest: { status: "complete", score: 78, total: 100, timeSpent: "120 mins", date: "2024-03-18", attempts: 2 }
    },
    {
      id: 3, initials: "AS", name: "Aditya Singh", email: "aditya.singh@hotmail.com",
      enrollmentDate: "2024-02-01", course: "Chemistry", avatarColor: "avatar-blue",
      subjects: {
        mathematics: { score: 65, total: 100, status: "complete", timeSpent: "60 mins" },
        english: { score: 82, total: 100, status: "complete", timeSpent: "45 mins" },
        socialStudies: { score: 90, total: 100, status: "complete", timeSpent: "50 mins" },
        science: { score: 72, total: 100, status: "complete", timeSpent: "55 mins" },
        computer: { score: 68, total: 100, status: "complete", timeSpent: "65 mins" }
      },
      quiz: { status: "pending" },
      mocktest: { status: "pending" }
    },
    {
      id: 4, initials: "SR", name: "Sanya Reddy", email: "sanya.reddy@gmail.com",
      enrollmentDate: "2024-01-25", course: "Biology", avatarColor: "avatar-blue",
      subjects: {
        mathematics: { score: 88, total: 100, status: "complete", timeSpent: "42 mins" },
        english: { score: 94, total: 100, status: "complete", timeSpent: "38 mins" },
        socialStudies: { score: 81, total: 100, status: "complete", timeSpent: '48 mins' },
        science: { score: 79, total: 100, status: "complete", timeSpent: "52 mins" },
        computer: { score: 91, total: 100, status: "complete", timeSpent: "30 mins" }
      },
      quiz: { status: "complete", score: 88, total: 100, timeSpent: "42 mins", date: "2024-03-17", attempts: 1 },
      mocktest: { status: "complete", score: 82, total: 100, timeSpent: "115 mins", date: "2024-03-19", attempts: 1 }
    },
    {
      id: 5, initials: "AK", name: "Ananya Kumar", email: "ananya.kumar@yahoo.com",
      enrollmentDate: "2024-02-05", course: "Computer Science", avatarColor: "avatar-blue",
      subjects: {
        mathematics: { score: 72, total: 100, status: "complete", timeSpent: "58 mins" },
        english: { score: 85, total: 100, status: "complete", timeSpent: "44 mins" },
        socialStudies: { score: 78, total: 100, status: "complete", timeSpent: "53 mins" },
        science: { score: 81, total: 100, status: "complete", timeSpent: "49 mins" },
        computer: { score: 76, total: 100, status: "complete", timeSpent: "62 mins" }
      },
      quiz: { status: "complete", score: 72, total: 100, timeSpent: "58 mins", date: "2024-03-20", attempts: 2 },
      mocktest: { status: "pending" }
    },
    {
      id: 6, initials: "RG", name: "Reyansh Gupta", email: "reyansh.gupta@gmail.com",
      enrollmentDate: "2024-02-10", course: "English", avatarColor: "avatar-blue",
      subjects: {
        mathematics: { score: 95, total: 100, status: "complete", timeSpent: "35 mins" },
        english: { score: 89, total: 100, status: "complete", timeSpent: "41 mins" },
        socialStudies: { score: 92, total: 100, status: "complete", timeSpent: "46 mins" },
        science: { score: 87, total: 100, status: "complete", timeSpent: "43 mins" },
        computer: { score: 98, total: 100, status: "complete", timeSpent: "28 mins" }
      },
      quiz: { status: "complete", score: 95, total: 100, timeSpent: "35 mins", date: "2024-03-21", attempts: 1 },
      mocktest: { status: "complete", score: 90, total: 100, timeSpent: "110 mins", date: "2024-03-23", attempts: 1 }
    },
    {
      id: 7, initials: "IJ", name: "Ishaan Joshi", email: "ishaan.joshi@hotmail.com",
      enrollmentDate: "2024-02-15", course: "Mathematics", avatarColor: "avatar-blue",
      subjects: {
        mathematics: { score: 58, total: 100, status: "complete", timeSpent: "70 mins" },
        english: { score: 62, total: 100, status: "complete", timeSpent: "65 mins" },
        socialStudies: { score: 71, total: 100, status: "complete", timeSpent: "60 mins" },
        science: { score: 55, total: 100, status: "complete", timeSpent: "75 mins" },
        computer: { score: 64, total: 100, status: "complete", timeSpent: "68 mins" }
      },
      quiz: { status: "pending" },
      mocktest: { status: "pending" }
    },
    {
      id: 8, initials: "MD", name: "Myra Desai", email: "myra.desai@gmail.com",
      enrollmentDate: "2024-02-20", course: "Physics", avatarColor: "avatar-blue",
      subjects: {
        mathematics: { score: 83, total: 100, status: "complete", timeSpent: "47 mins" },
        english: { score: 91, total: 100, status: "complete", timeSpent: "39 mins" },
        socialStudies: { score: 86, total: 100, status: "complete", timeSpent: "51 mins" },
        science: { score: 88, total: 100, status: "complete", timeSpent: "46 mins" },
        computer: { score: 84, total: 100, status: "complete", timeSpent: "44 mins" }
      },
      quiz: { status: "complete", score: 83, total: 100, timeSpent: "47 mins", date: "2024-03-22", attempts: 1 },
      mocktest: { status: "complete", score: 79, total: 100, timeSpent: "118 mins", date: "2024-03-24", attempts: 2 }
    }
  ];

  // Check screen size for responsiveness
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  const handleViewDetails = (student) => {
    if (onViewStudentDetails) {
      onViewStudentDetails(student);
    } else {
      setSelectedStudent(student);
      setCurrentView('details');
    }
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedStudent(null);
  };

  // Responsive container styles
  const containerStyle = {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    width: '100%',
    overflowX: 'hidden'
  };

  const mainContentStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    width: '100%',
    padding: isMobile ? '0' : '0',
    margin: 0
  };

  // Filter logic for ExportModal
  const filteredStudents = studentsData.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' ||
                         (filterStatus === 'quiz' && student.quiz.status === 'complete') ||
                         (filterStatus === 'mocktest' && student.mocktest.status === 'complete') ||
                         (filterStatus === 'pending' && (student.quiz.status === 'pending' || student.mocktest.status === 'pending'));
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={containerStyle}>
      <ExportModal
        showExportConfirm={showExportConfirm}
        setShowExportConfirm={setShowExportConfirm}
        filteredStudents={filteredStudents}
        isMobile={isMobile}
      />
      
      <div style={mainContentStyle}>
        <Header
          currentView={currentView}
          selectedStudent={selectedStudent}
          showAnalytics={showAnalytics}
          setShowAnalytics={setShowAnalytics}
          handleExportResults={() => setShowExportConfirm(true)}
          handleBackToList={handleBackToList}
          isMobile={isMobile}
        />

        {showAnalytics ? (
          <AnalyticsView
            studentsData={studentsData}
            onClose={() => setShowAnalytics(false)}
            isMobile={isMobile}
          />
        ) : (
          <>
            {currentView === 'details' ? (
              <StudentDetail
                selectedStudent={selectedStudent}
                onBack={handleBackToList}
                handleBackToList={handleBackToList}
                isMobile={isMobile}
              />
            ) : (
              <StudentList
                studentsData={studentsData}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                handleViewDetails={handleViewDetails}
                handleExportResults={() => setShowExportConfirm(true)}
                setShowAnalytics={setShowAnalytics}
                isMobile={isMobile}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default StudentResults;