import React, { useState, useEffect } from 'react';

const StudentDetail = ({ selectedStudent, onBack, handleBackToList }) => {
  const [isMobile, setIsMobile] = useState(false);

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

  // Use onBack if provided, otherwise use handleBackToList for backward compatibility
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (handleBackToList) {
      handleBackToList();
    }
  };

  if (!selectedStudent) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        padding: '40px',
        textAlign: 'center',
        color: '#666',
        backgroundColor: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
      }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>👨‍🎓</div>
        <h2 style={{ margin: '0 0 10px 0', color: '#2D5D7B', fontSize: '1.8rem' }}>No Student Selected</h2>
        <p style={{ margin: '0', fontSize: '16px' }}>Please select a student to view details.</p>
        <button 
          onClick={handleBack}
          style={{
            marginTop: '20px',
            padding: '10px 20px',
            backgroundColor: '#2D5D7B',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          ← Back to Results
        </button>
      </div>
    );
  }

  // Color variables based on your theme
  const colors = {
    primary: '#2D5D7B',
    primaryLight: 'rgba(45, 93, 123, 0.1)',
    secondary: '#79B3D7',
    accent: '#A62D69',
    accentLight: 'rgba(166, 45, 105, 0.1)',
    light: '#F4F8FB',
    dark: '#222831',
    success: '#3CB371',
    warning: '#FFC107',
    danger: '#DC3545',
    info: '#4DD0E1',
    muted: '#B0BEC5',
    white: '#FFFFFF',
    borderColor: 'rgba(0, 0, 0, 0.1)'
  };

  // Full page container style
  const containerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.light,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    zIndex: 1000,
    overflow: 'auto'
  };

  // Content wrapper with proper spacing
  const contentStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: isMobile ? '80px 20px 20px 20px' : '100px 40px 40px 40px'
  };

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '20px',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: `1px solid ${colors.borderColor}`
  };

  const backButtonStyle = {
    padding: '10px 20px',
    backgroundColor: colors.primary,
    color: colors.white,
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const sectionStyle = {
    background: colors.white,
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    border: `1px solid ${colors.borderColor}`,
    marginBottom: '20px'
  };

  const infoGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px'
  };

  const infoItemStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  };

  const performanceCardsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '20px',
    marginTop: '20px'
  };

  const performanceCardStyle = {
    background: colors.primaryLight,
    padding: '20px',
    borderRadius: '10px',
    border: `1px solid ${colors.borderColor}`,
    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
  };

  const performanceContentStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  };

  const performanceMetricStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 0',
    borderBottom: `1px solid ${colors.borderColor}`,
    fontSize: '0.9rem'
  };

  const titleStyle = {
    color: colors.primary,
    marginBottom: '20px',
    fontSize: '1.4rem',
    fontWeight: '700',
    borderBottom: `2px solid ${colors.primaryLight}`,
    paddingBottom: '12px'
  };

  const subtitleStyle = {
    color: colors.primary,
    marginBottom: '15px',
    fontSize: '1.1rem',
    fontWeight: '600'
  };

  const labelStyle = {
    fontSize: '0.85rem',
    color: colors.muted,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  };

  const valueStyle = {
    fontSize: '1rem',
    color: colors.dark,
    fontWeight: '600'
  };

  const avatarStyle = {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: colors.primary,
    color: colors.white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    fontWeight: 'bold',
    flexShrink: 0
  };

  const headerContentStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    flex: 1
  };

  const studentInfoHeaderStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1
  };

  const studentNameStyle = {
    margin: 0,
    color: colors.primary,
    fontSize: '1.8rem',
    fontWeight: '700',
    lineHeight: 1.2
  };

  const studentEmailStyle = {
    margin: 0,
    color: colors.muted,
    fontSize: '1rem',
    fontWeight: '400'
  };

  const buttonContainerStyle = {
    display: 'flex',
    gap: '12px'
  };

  const getStatusBadge = (status, score, total) => {
    if (status === 'complete') {
      const percentage = (score / total) * 100;
      let badgeStyle = {
        padding: '6px 12px',
        borderRadius: '12px',
        fontSize: '0.7rem',
        fontWeight: '600',
        display: 'inline-block',
        minWidth: '80px',
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: '0.3px'
      };

      if (percentage >= 80) {
        badgeStyle = { ...badgeStyle, backgroundColor: colors.success, color: colors.white };
      } else if (percentage >= 60) {
        badgeStyle = { ...badgeStyle, backgroundColor: colors.warning, color: colors.dark };
      } else {
        badgeStyle = { ...badgeStyle, backgroundColor: colors.danger, color: colors.white };
      }
      
      return (
        <span style={badgeStyle}>
          COMPLETE ({score}/{total})
        </span>
      );
    }
    
    const pendingStyle = {
      padding: '6px 12px',
      borderRadius: '12px',
      fontSize: '0.7rem',
      fontWeight: '600',
      display: 'inline-block',
      minWidth: '80px',
      textAlign: 'center',
      textTransform: 'uppercase',
      letterSpacing: '0.3px',
      backgroundColor: colors.muted,
      color: colors.white
    };
    
    return <span style={pendingStyle}>PENDING</span>;
  };

  // Format subject names for display
  const formatSubjectName = (subject) => {
    const formatted = subject.charAt(0).toUpperCase() + subject.slice(1).replace(/([A-Z])/g, ' $1');
    return formatted;
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        {/* Header with back button and student info */}
        <div style={headerStyle}>
          <div style={headerContentStyle}>
            <div style={avatarStyle}>
              {selectedStudent.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div style={studentInfoHeaderStyle}>
              <h1 style={studentNameStyle}>{selectedStudent.name}</h1>
              <p style={studentEmailStyle}>{selectedStudent.email}</p>
            </div>
          </div>
          
          <div style={buttonContainerStyle}>
            <button 
              style={backButtonStyle}
              onClick={handleBack}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = '#245267';
                e.target.style.transform = 'translateY(-1px)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = colors.primary;
                e.target.style.transform = 'translateY(0)';
              }}
            >
              ← Back to Results
            </button>
          </div>
        </div>

        {/* Student Information Section */}
        <div style={sectionStyle}>
          <h3 style={titleStyle}>Student Information</h3>
          <div style={infoGridStyle}>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Full Name</span>
              <span style={valueStyle}>{selectedStudent.name}</span>
            </div>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Email Address</span>
              <span style={valueStyle}>{selectedStudent.email}</span>
            </div>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Course</span>
              <span style={valueStyle}>{selectedStudent.course}</span>
            </div>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Enrollment Date</span>
              <span style={valueStyle}>{selectedStudent.enrollmentDate}</span>
            </div>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Student ID</span>
              <span style={valueStyle}>{selectedStudent.id}</span>
            </div>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Initials</span>
              <span style={valueStyle}>{selectedStudent.initials}</span>
            </div>
          </div>
        </div>

        {/* Subject-wise Performance Section */}
        <div style={sectionStyle}>
          <h3 style={titleStyle}>Subject-wise Performance</h3>
          <div style={performanceCardsStyle}>
            {Object.entries(selectedStudent.subjects).map(([subject, data]) => (
              <div 
                key={subject} 
                style={{
                  ...performanceCardStyle,
                  backgroundColor: data.status === 'complete' ? colors.primaryLight : colors.light
                }}
                onMouseOver={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                  }
                }}
                onMouseOut={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                  }
                }}
              >
                <h4 style={subtitleStyle}>
                  {formatSubjectName(subject)}
                </h4>
                <div style={performanceContentStyle}>
                  {getStatusBadge(data.status, data.score, data.total)}
                  {data.status === 'complete' && (
                    <>
                      <div style={performanceMetricStyle}>
                        <span style={{color: colors.dark}}>Score: </span>
                        <strong style={{color: colors.primary}}>{data.score}/{data.total}</strong>
                      </div>
                      <div style={performanceMetricStyle}>
                        <span style={{color: colors.dark}}>Percentage: </span>
                        <strong style={{color: colors.primary}}>{((data.score / data.total) * 100).toFixed(1)}%</strong>
                      </div>
                      <div style={{...performanceMetricStyle, borderBottom: 'none'}}>
                        <span style={{color: colors.dark}}>Time Spent: </span>
                        <strong style={{color: colors.primary}}>{data.timeSpent}</strong>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Test Performance Section */}
        <div style={sectionStyle}>
          <h3 style={titleStyle}>Current Test Performance</h3>
          <div style={performanceCardsStyle}>
            <div 
              style={performanceCardStyle}
              onMouseOver={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                }
              }}
              onMouseOut={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                }
              }}
            >
              <h4 style={subtitleStyle}>Quiz Performance</h4>
              <div style={performanceContentStyle}>
                {getStatusBadge(selectedStudent.quiz.status, selectedStudent.quiz.score, selectedStudent.quiz.total)}
                {selectedStudent.quiz.status === 'complete' && (
                  <>
                    <div style={performanceMetricStyle}>
                      <span style={{color: colors.dark}}>Score: </span>
                      <strong style={{color: colors.primary}}>{selectedStudent.quiz.score}/{selectedStudent.quiz.total}</strong>
                    </div>
                    <div style={performanceMetricStyle}>
                      <span style={{color: colors.dark}}>Percentage: </span>
                      <strong style={{color: colors.primary}}>{((selectedStudent.quiz.score / selectedStudent.quiz.total) * 100).toFixed(1)}%</strong>
                    </div>
                    <div style={performanceMetricStyle}>
                      <span style={{color: colors.dark}}>Time Spent: </span>
                      <strong style={{color: colors.primary}}>{selectedStudent.quiz.timeSpent}</strong>
                    </div>
                    <div style={performanceMetricStyle}>
                      <span style={{color: colors.dark}}>Date: </span>
                      <strong style={{color: colors.primary}}>{selectedStudent.quiz.date}</strong>
                    </div>
                    <div style={{...performanceMetricStyle, borderBottom: 'none'}}>
                      <span style={{color: colors.dark}}>Attempts: </span>
                      <strong style={{color: colors.primary}}>{selectedStudent.quiz.attempts}</strong>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div 
              style={performanceCardStyle}
              onMouseOver={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                }
              }}
              onMouseOut={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                }
              }}
            >
              <h4 style={subtitleStyle}>Mock Test Performance</h4>
              <div style={performanceContentStyle}>
                {getStatusBadge(selectedStudent.mocktest.status, selectedStudent.mocktest.score, selectedStudent.mocktest.total)}
                {selectedStudent.mocktest.status === 'complete' && (
                  <>
                    <div style={performanceMetricStyle}>
                      <span style={{color: colors.dark}}>Score: </span>
                      <strong style={{color: colors.primary}}>{selectedStudent.mocktest.score}/{selectedStudent.mocktest.total}</strong>
                    </div>
                    <div style={performanceMetricStyle}>
                      <span style={{color: colors.dark}}>Percentage: </span>
                      <strong style={{color: colors.primary}}>{((selectedStudent.mocktest.score / selectedStudent.mocktest.total) * 100).toFixed(1)}%</strong>
                    </div>
                    <div style={performanceMetricStyle}>
                      <span style={{color: colors.dark}}>Time Spent: </span>
                      <strong style={{color: colors.primary}}>{selectedStudent.mocktest.timeSpent}</strong>
                    </div>
                    <div style={performanceMetricStyle}>
                      <span style={{color: colors.dark}}>Date: </span>
                      <strong style={{color: colors.primary}}>{selectedStudent.mocktest.date}</strong>
                    </div>
                    <div style={{...performanceMetricStyle, borderBottom: 'none'}}>
                      <span style={{color: colors.dark}}>Attempts: </span>
                      <strong style={{color: colors.primary}}>{selectedStudent.mocktest.attempts}</strong>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Overall Performance Summary */}
        <div style={sectionStyle}>
          <h3 style={titleStyle}>Overall Performance Summary</h3>
          <div style={infoGridStyle}>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Completed Subjects</span>
              <span style={valueStyle}>
                {Object.values(selectedStudent.subjects).filter(subj => subj.status === 'complete').length} / {Object.keys(selectedStudent.subjects).length}
              </span>
            </div>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Average Score</span>
              <span style={valueStyle}>
                {(() => {
                  const completedSubjects = Object.values(selectedStudent.subjects).filter(subj => subj.status === 'complete');
                  if (completedSubjects.length === 0) return 'N/A';
                  const avgScore = completedSubjects.reduce((sum, subj) => sum + subj.score, 0) / completedSubjects.length;
                  return `${avgScore.toFixed(1)}%`;
                })()}
              </span>
            </div>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Quiz Status</span>
              <span style={{
                ...valueStyle,
                color: selectedStudent.quiz.status === 'complete' ? colors.success : colors.danger
              }}>
                {selectedStudent.quiz.status === 'complete' ? 'Completed' : 'Pending'}
              </span>
            </div>
            <div style={infoItemStyle}>
              <span style={labelStyle}>Mock Test Status</span>
              <span style={{
                ...valueStyle,
                color: selectedStudent.mocktest.status === 'complete' ? colors.success : colors.danger
              }}>
                {selectedStudent.mocktest.status === 'complete' ? 'Completed' : 'Pending'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;