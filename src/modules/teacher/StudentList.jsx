import React from 'react';
import AnalyticsView from './AnalyticsView';

const StudentList = ({
  studentsData,
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
  showAnalytics,
  setShowAnalytics,
  handleViewDetails,
  handleExportResults
}) => {
  const [isMobile, setIsMobile] = React.useState(false);

  // Check screen size for responsiveness
  React.useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  const filteredStudents = studentsData.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' ||
                         (filterStatus === 'quiz' && student.quiz.status === 'complete') ||
                         (filterStatus === 'mocktest' && student.mocktest.status === 'complete') ||
                         (filterStatus === 'pending' && (student.quiz.status === 'pending' || student.mocktest.status === 'pending'));
    
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status, score, total) => {
    if (status === 'complete') {
      const percentage = (score / total) * 100;
      let badgeStyle = {
        padding: isMobile ? '3px 6px' : '4px 8px',
        borderRadius: '12px',
        fontSize: isMobile ? '0.55rem' : '0.65rem',
        fontWeight: '600',
        display: 'inline-block',
        minWidth: isMobile ? '55px' : '70px',
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: '0.3px',
        fontFamily: 'Inter, sans-serif'
      };

      if (percentage >= 80) {
        badgeStyle = { ...badgeStyle, backgroundColor: '#10b981', color: '#ffffff' };
      } else if (percentage >= 60) {
        badgeStyle = { ...badgeStyle, backgroundColor: '#10b981', color: '#ffffff' };
      } else {
        badgeStyle = { ...badgeStyle, backgroundColor: '#ef4444', color: '#ffffff' };
      }
      
      return (
        <span style={badgeStyle}>
          {isMobile ? '✓' : `complete (${score}/${total})`}
        </span>
      );
    }
    
    const pendingStyle = {
      padding: isMobile ? '3px 6px' : '4px 8px',
      borderRadius: '12px',
      fontSize: isMobile ? '0.55rem' : '0.65rem',
      fontWeight: '600',
      display: 'inline-block',
      minWidth: isMobile ? '55px' : '70px',
      textAlign: 'center',
      textTransform: 'uppercase',
      letterSpacing: '0.3px',
      fontFamily: 'Inter, sans-serif',
      backgroundColor: '#6b7280',
      color: '#ffffff'
    };
    
    return <span style={pendingStyle}>{isMobile ? '⏳' : 'PENDING'}</span>;
  };

  // Main container style that fills the entire available space
  const containerStyle = {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#F4F8FB',
    overflow: 'hidden',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    margin: 0,
    padding: 0
  };

  const contentStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    width: '100%',
    minWidth: '100%'
  };

  const summaryCardsStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: isMobile ? '12px' : '20px',
    marginBottom: isMobile ? '16px' : '20px',
    padding: isMobile ? '16px' : '30px 30px 20px 30px',
    width: '100%',
    boxSizing: 'border-box'
  };

  const summaryCardStyle = {
    background: '#ffffff',
    padding: isMobile ? '16px' : '20px',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    border: '1px solid #e2e8f0',
    textAlign: 'center',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    width: '100%',
    boxSizing: 'border-box'
  };

  const tableHeaderStyle = {
    padding: isMobile ? '0 16px 12px 16px' : '0 30px 15px 30px',
    background: 'transparent',
    display: 'flex',
    alignItems: isMobile ? 'flex-start' : 'center',
    justifyContent: 'space-between',
    flexDirection: isMobile ? 'column' : 'row',
    gap: isMobile ? '12px' : '0',
    width: '100%',
    boxSizing: 'border-box'
  };

  const tableContainerStyle = {
    flex: 1,
    overflow: 'auto',
    padding: isMobile ? '0 16px 20px 16px' : '0 30px 30px 30px',
    background: 'transparent',
    width: '100%',
    boxSizing: 'border-box'
  };

  const tableWrapperStyle = {
    width: '100%',
    overflowX: 'auto',
    height: '100%',
    minHeight: '200px'
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: isMobile ? '0.8rem' : '0.9rem',
    background: '#ffffff',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    border: '1px solid #e2e8f0',
    fontFamily: 'Inter, sans-serif',
    minWidth: isMobile ? '600px' : '100%',
    tableLayout: 'fixed'
  };

  const thStyle = {
    backgroundColor: '#2D5D7B',
    color: '#ffffff !important',
    padding: isMobile ? '12px 8px' : '16px 12px',
    textAlign: 'left',
    fontWeight: '600',
    borderBottom: '1px solid #e2e8f0',
    position: 'sticky',
    top: 0,
    zIndex: 10,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    fontSize: isMobile ? '0.7rem' : '0.8rem',
    fontFamily: 'Inter, sans-serif',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  };

  const tdStyle = {
    padding: isMobile ? '12px 8px' : '16px 12px',
    borderBottom: '1px solid #e2e8f0',
    color: '#374151',
    verticalAlign: 'middle',
    fontFamily: 'Inter, sans-serif',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  };

  const studentInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: isMobile ? '8px' : '12px',
    minWidth: 0
  };

  const avatarStyle = {
    width: isMobile ? '32px' : '40px',
    height: isMobile ? '32px' : '40px',
    borderRadius: '50%',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    fontSize: isMobile ? '0.8rem' : '0.9rem',
    fontFamily: 'Inter, sans-serif',
    backgroundColor: '#2563eb',
    flexShrink: 0
  };

  const viewDetailsBtnStyle = {
    padding: isMobile ? '6px 8px' : '8px 16px',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: isMobile ? '0.7rem' : '0.8rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    fontFamily: 'Inter, sans-serif',
    whiteSpace: 'nowrap'
  };

  const totalStudents = studentsData.length;
  const quizCompleted = studentsData.filter(student => student.quiz.status === 'complete').length;
  const quizPending = studentsData.filter(student => student.quiz.status === 'pending').length;
  const mocktestCompleted = studentsData.filter(student => student.mocktest.status === 'complete').length;
  const mocktestPending = studentsData.filter(student => student.mocktest.status === 'pending').length;

  return (
    <div style={containerStyle}>
      {showAnalytics ? (
        <AnalyticsView 
          studentsData={studentsData} 
          onClose={() => setShowAnalytics(false)}
        />
      ) : (
        <div style={contentStyle}>
          {/* Summary Cards Section */}
          <div style={summaryCardsStyle}>
            <div style={{...summaryCardStyle, borderTop: '4px solid #2D5D7B'}}>
              <div style={{
                fontSize: isMobile ? '1.5rem' : '2rem', 
                fontWeight: '700', 
                color: '#1e293b', 
                marginBottom: isMobile ? '4px' : '8px'
              }}>
                {totalStudents}
              </div>
              <div style={{
                color: '#64748b', 
                fontSize: isMobile ? '0.75rem' : '0.85rem', 
                fontWeight: '500', 
                textTransform: 'uppercase', 
                letterSpacing: '0.5px', 
                marginBottom: isMobile ? '12px' : '16px'
              }}>
                TOTAL STUDENTS
              </div>
              <div style={{
                display: 'flex', 
                justifyContent: 'center', 
                gap: isMobile ? '20px' : '30px', 
                marginTop: isMobile ? '12px' : '16px'
              }}>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <div style={{
                    fontSize: isMobile ? '0.9rem' : '1.1rem', 
                    fontWeight: '700', 
                    marginBottom: '4px', 
                    color: '#10b981'
                  }}>
                    {totalStudents}
                  </div>
                  <div style={{
                    fontSize: isMobile ? '0.6rem' : '0.7rem', 
                    color: '#64748b', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.3px'
                  }}>
                    ENROLLED
                  </div>
                </div>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <div style={{
                    fontSize: isMobile ? '0.9rem' : '1.1rem', 
                    fontWeight: '700', 
                    marginBottom: '4px', 
                    color: '#6b7280'
                  }}>
                    0
                  </div>
                  <div style={{
                    fontSize: isMobile ? '0.6rem' : '0.7rem', 
                    color: '#64748b', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.3px'
                  }}>
                    DROPPED
                  </div>
                </div>
              </div>
            </div>

            <div style={{...summaryCardStyle, borderTop: '4px solid #10b981'}}>
              <div style={{
                fontSize: isMobile ? '1.5rem' : '2rem', 
                fontWeight: '700', 
                color: '#1e293b', 
                marginBottom: isMobile ? '4px' : '8px'
              }}>
                {quizCompleted}
              </div>
              <div style={{
                color: '#64748b', 
                fontSize: isMobile ? '0.75rem' : '0.85rem', 
                fontWeight: '500', 
                textTransform: 'uppercase', 
                letterSpacing: '0.5px', 
                marginBottom: isMobile ? '12px' : '16px'
              }}>
                QUIZ COMPLETED
              </div>
              <div style={{
                display: 'flex', 
                justifyContent: 'center', 
                gap: isMobile ? '20px' : '30px', 
                marginTop: isMobile ? '12px' : '16px'
              }}>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <div style={{
                    fontSize: isMobile ? '0.9rem' : '1.1rem', 
                    fontWeight: '700', 
                    marginBottom: '4px', 
                    color: '#10b981'
                  }}>
                    {quizCompleted}
                  </div>
                  <div style={{
                    fontSize: isMobile ? '0.6rem' : '0.7rem', 
                    color: '#64748b', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.3px'
                  }}>
                    COMPLETED
                  </div>
                </div>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <div style={{
                    fontSize: isMobile ? '0.9rem' : '1.1rem', 
                    fontWeight: '700', 
                    marginBottom: '4px', 
                    color: '#6b7280'
                  }}>
                    {quizPending}
                  </div>
                  <div style={{
                    fontSize: isMobile ? '0.6rem' : '0.7rem', 
                    color: '#64748b', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.3px'
                  }}>
                    PENDING
                  </div>
                </div>
              </div>
            </div>

            <div style={{...summaryCardStyle, borderTop: '4px solid #10b981'}}>
              <div style={{
                fontSize: isMobile ? '1.5rem' : '2rem', 
                fontWeight: '700', 
                color: '#1e293b', 
                marginBottom: isMobile ? '4px' : '8px'
              }}>
                {mocktestCompleted}
              </div>
              <div style={{
                color: '#64748b', 
                fontSize: isMobile ? '0.75rem' : '0.85rem', 
                fontWeight: '500', 
                textTransform: 'uppercase', 
                letterSpacing: '0.5px', 
                marginBottom: isMobile ? '12px' : '16px'
              }}>
                MOCK TEST COMPLETED
              </div>
              <div style={{
                display: 'flex', 
                justifyContent: 'center', 
                gap: isMobile ? '20px' : '30px', 
                marginTop: isMobile ? '12px' : '16px'
              }}>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <div style={{
                    fontSize: isMobile ? '0.9rem' : '1.1rem', 
                    fontWeight: '700', 
                    marginBottom: '4px', 
                    color: '#10b981'
                  }}>
                    {mocktestCompleted}
                  </div>
                  <div style={{
                    fontSize: isMobile ? '0.6rem' : '0.7rem', 
                    color: '#64748b', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.3px'
                  }}>
                    COMPLETED
                  </div>
                </div>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <div style={{
                    fontSize: isMobile ? '0.9rem' : '1.1rem', 
                    fontWeight: '700', 
                    marginBottom: '4px', 
                    color: '#6b7280'
                  }}>
                    {mocktestPending}
                  </div>
                  <div style={{
                    fontSize: isMobile ? '0.6rem' : '0.7rem', 
                    color: '#64748b', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.3px'
                  }}>
                    PENDING
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Table Section with search and filter */}
          <div style={tableHeaderStyle}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: isMobile ? '12px' : '16px',
              flexWrap: 'wrap',
              width: isMobile ? '100%' : 'auto'
            }}>
              <div style={{position: 'relative', flex: isMobile ? '1' : '0 0 auto'}}>
                <input
                  type="text"
                  placeholder={isMobile ? "Search students..." : "Search students by name or email..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    padding: isMobile ? '10px 35px 10px 12px' : '12px 45px 12px 16px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: isMobile ? '0.8rem' : '0.9rem',
                    backgroundColor: '#ffffff',
                    color: '#374151',
                    fontFamily: 'Inter, sans-serif',
                    width: isMobile ? '100%' : '300px',
                    minWidth: isMobile ? 'auto' : '300px',
                    boxSizing: 'border-box'
                  }}
                />
                <span style={{
                  position: 'absolute', 
                  right: isMobile ? '10px' : '16px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#9ca3af',
                  fontSize: isMobile ? '0.8rem' : '1rem'
                }}>
                  🔍
                </span>
              </div>
              
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                style={{
                  padding: isMobile ? '10px 12px' : '12px 16px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  backgroundColor: '#ffffff',
                  fontSize: isMobile ? '0.8rem' : '0.9rem',
                  width: isMobile ? '100%' : '180px',
                  minWidth: isMobile ? 'auto' : '180px',
                  color: '#374151',
                  fontFamily: 'Inter, sans-serif',
                  boxSizing: 'border-box'
                }}
              >
                <option value="all">All Students</option>
                <option value="quiz">Quiz Completed</option>
                <option value="mocktest">Mock Test Completed</option>
                <option value="pending">Pending Tests</option>
              </select>
            </div>

            <div style={{
              color: '#64748b',
              fontSize: isMobile ? '0.7rem' : '0.8rem',
              fontWeight: '500',
              fontFamily: 'Inter, sans-serif',
              backgroundColor: '#ffffff',
              padding: isMobile ? '4px 8px' : '6px 12px',
              borderRadius: '4px',
              display: 'inline-block',
              border: '1px solid #e2e8f0',
              alignSelf: isMobile ? 'flex-end' : 'center',
              marginTop: isMobile ? '8px' : '0'
            }}>
              Showing {filteredStudents.length} of {studentsData.length} students
            </div>
          </div>

          <div style={tableContainerStyle}>
            <div style={tableWrapperStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={{...thStyle, width: isMobile ? '50px' : '80px'}}>
                      {isMobile ? 'NO.' : 'SERIAL.No'}
                    </th>
                    <th style={{...thStyle, width: isMobile ? '120px' : '200px'}}>
                      STUDENT NAME
                    </th>
                    {!isMobile && (
                      <th style={{...thStyle, width: '250px'}}>
                        EMAIL ID
                      </th>
                    )}
                    <th style={{...thStyle, width: isMobile ? '80px' : '120px'}}>
                      QUIZ
                    </th>
                    <th style={{...thStyle, width: isMobile ? '100px' : '150px'}}>
                      MOCK TEST
                    </th>
                    <th style={{...thStyle, width: isMobile ? '70px' : '120px'}}>
                      ACTIONS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student, index) => (
                    <tr 
                      key={student.id} 
                      style={{
                        transition: 'background-color 0.2s ease'
                      }}
                      onMouseOver={(e) => !isMobile && (e.currentTarget.style.backgroundColor = '#f8fafc')}
                      onMouseOut={(e) => !isMobile && (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <td style={{
                        ...tdStyle, 
                        width: isMobile ? '50px' : '80px', 
                        fontWeight: '600', 
                        color: '#374151', 
                        textAlign: 'center'
                      }}>
                        {index + 1}
                      </td>
                      <td style={{...tdStyle, width: isMobile ? '120px' : '200px'}}>
                        <div style={studentInfoStyle}>
                          <div style={avatarStyle}>
                            {student.initials}
                          </div>
                          <div style={{minWidth: 0, flex: 1}}>
                            <div style={{
                              fontWeight: '600', 
                              color: '#1e293b', 
                              fontSize: isMobile ? '0.8rem' : '0.9rem',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}>
                              {student.name}
                            </div>
                            {isMobile && (
                              <div style={{
                                color: '#64748b', 
                                fontSize: '0.7rem',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                              }}>
                                {student.email}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      {!isMobile && (
                        <td style={{...tdStyle, width: '250px', color: '#64748b', fontSize: '0.85rem'}}>
                          <div style={{
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}>
                            {student.email}
                          </div>
                        </td>
                      )}
                      <td style={{...tdStyle, width: isMobile ? '80px' : '120px'}}>
                        <div style={{
                          display: 'flex', 
                          flexDirection: 'column', 
                          gap: '2px', 
                          alignItems: isMobile ? 'center' : 'flex-start'
                        }}>
                          {getStatusBadge(student.quiz.status, student.quiz.score, student.quiz.total)}
                          {student.quiz.timeSpent && !isMobile && (
                            <span style={{fontSize: '0.65rem', color: '#64748b', fontStyle: 'italic'}}>
                              {student.quiz.timeSpent}
                            </span>
                          )}
                        </div>
                      </td>
                      <td style={{...tdStyle, width: isMobile ? '100px' : '150px'}}>
                        <div style={{
                          display: 'flex', 
                          flexDirection: 'column', 
                          gap: '2px', 
                          alignItems: isMobile ? 'center' : 'flex-start'
                        }}>
                          {getStatusBadge(student.mocktest.status, student.mocktest.score, student.mocktest.total)}
                          {student.mocktest.timeSpent && !isMobile && (
                            <span style={{fontSize: '0.65rem', color: '#64748b', fontStyle: 'italic'}}>
                              {student.mocktest.timeSpent}
                            </span>
                          )}
                        </div>
                      </td>
                      <td style={{...tdStyle, width: isMobile ? '70px' : '120px', textAlign: 'center'}}>
                        <button 
                          style={viewDetailsBtnStyle}
                          onClick={() => handleViewDetails(student)}
                          onMouseOver={(e) => !isMobile && (e.target.style.backgroundColor = '#1d4ed8')}
                          onMouseOut={(e) => !isMobile && (e.target.style.backgroundColor = '#2563eb')}
                        >
                          {isMobile ? 'View' : 'View Details'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;