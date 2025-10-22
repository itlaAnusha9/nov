import React, { useState, useEffect } from 'react';

const AnalyticsView = ({ studentsData, onClose }) => {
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

  // Calculate subject-wise average scores
  const calculateSubjectAverages = () => {
    const subjects = ['mathematics', 'english', 'socialStudies', 'science', 'computer'];
    const averages = {};
    
    subjects.forEach(subject => {
      const scores = studentsData
        .filter(student => student.subjects && student.subjects[subject]?.status === 'complete')
        .map(student => student.subjects[subject].score);
      
      if (scores.length > 0) {
        const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
        averages[subject] = Math.round(average);
      } else {
        averages[subject] = 0;
      }
    });
    
    return averages;
  };

  // Calculate top performing student
  const calculateTopStudent = () => {
    if (!studentsData || studentsData.length === 0) {
      return { name: 'N/A', averageScore: 0 };
    }

    const studentsWithAverage = studentsData.map(student => {
      const subjectScores = student.subjects ? 
        Object.values(student.subjects)
          .filter(subject => subject.status === 'complete')
          .map(subject => subject.score) : [];
      
      const averageScore = subjectScores.length > 0 
        ? subjectScores.reduce((sum, score) => sum + score, 0) / subjectScores.length
        : 0;
      
      return {
        ...student,
        averageScore: Math.round(averageScore)
      };
    });

    return studentsWithAverage.reduce((topStudent, currentStudent) => {
      return currentStudent.averageScore > topStudent.averageScore ? currentStudent : topStudent;
    }, { averageScore: 0 });
  };

  // Calculate overall class average
  const calculateClassAverage = () => {
    if (!studentsData || studentsData.length === 0) return 0;

    const allSubjectScores = studentsData.flatMap(student => 
      student.subjects ? 
        Object.values(student.subjects)
          .filter(subject => subject.status === 'complete')
          .map(subject => subject.score) : []
    );

    if (allSubjectScores.length === 0) return 0;
    
    const totalScore = allSubjectScores.reduce((sum, score) => sum + score, 0);
    return Math.round(totalScore / allSubjectScores.length);
  };

  const subjectAverages = calculateSubjectAverages();
  const topStudent = calculateTopStudent();
  const classAverage = calculateClassAverage();
  
  // Subject display names
  const subjectNames = {
    mathematics: isMobile ? 'Math' : 'Mathematics',
    english: 'English',
    socialStudies: isMobile ? 'Social' : 'Social Studies',
    science: 'Science',
    computer: isMobile ? 'Computer' : 'Computer Science'
  };

  // Calculate overall statistics
  const totalStudents = studentsData?.length || 0;
  const quizCompleted = studentsData?.filter(student => student.quiz?.status === 'complete').length || 0;
  const mocktestCompleted = studentsData?.filter(student => student.mocktest?.status === 'complete').length || 0;
  const totalQuizScore = studentsData
    ?.filter(student => student.quiz?.status === 'complete')
    .reduce((sum, student) => sum + (student.quiz?.score || 0), 0) || 0;
  const averageQuizScore = quizCompleted > 0 ? Math.round(totalQuizScore / quizCompleted) : 0;

  // ENLARGED Main container style that fits into hero page
  const containerStyle = {
    width: '100%',
    minHeight: '100vh',
    backgroundColor: colors.white,
    fontFamily: 'Inter, sans-serif',
    overflowX: 'hidden',
    margin: 0,
    padding: 0,
    position: 'relative'
  };

  // ENLARGED Content style
  const contentStyle = {
    width: '100%',
    maxWidth: '100%',
    padding: isMobile ? '20px' : '32px',
    boxSizing: 'border-box',
    overflowX: 'hidden'
  };

  // ENLARGED Header style
  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: isMobile ? 'flex-start' : 'center',
    marginBottom: isMobile ? '24px' : '36px',
    flexDirection: isMobile ? 'column' : 'row',
    gap: isMobile ? '16px' : '0',
    width: '100%'
  };

  // ENLARGED Title style
  const titleStyle = {
    fontSize: isMobile ? '1.6rem' : '2.2rem',
    fontWeight: '700',
    color: colors.dark,
    margin: 0,
    lineHeight: '1.2'
  };

  // ENLARGED Close button style
  const closeButtonStyle = {
    padding: isMobile ? '10px 20px' : '12px 24px',
    backgroundColor: colors.danger,
    color: colors.white,
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: isMobile ? '0.9rem' : '1rem',
    fontWeight: '600',
    fontFamily: 'Inter, sans-serif',
    transition: 'all 0.3s ease',
    alignSelf: isMobile ? 'flex-end' : 'center',
    whiteSpace: 'nowrap',
    minWidth: 'fit-content'
  };

  // ENLARGED Card style
  const cardStyle = {
    background: colors.white,
    padding: isMobile ? '20px' : '28px',
    borderRadius: '16px',
    boxShadow: `0 4px 20px rgba(0, 0, 0, 0.12)`,
    border: `1px solid ${colors.borderColor}`,
    marginBottom: isMobile ? '20px' : '28px',
    width: '100%',
    boxSizing: 'border-box',
    overflow: 'hidden'
  };

  // ENLARGED Card title style
  const cardTitleStyle = {
    fontSize: isMobile ? '1.2rem' : '1.5rem',
    fontWeight: '600',
    color: colors.primary,
    marginBottom: isMobile ? '16px' : '20px',
    borderBottom: `3px solid ${colors.primaryLight}`,
    paddingBottom: '12px'
  };

  // ENLARGED Bar chart styles
  const barChartContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: isMobile ? '14px' : '18px',
    marginTop: isMobile ? '16px' : '20px',
    width: '100%'
  };

  const barItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: isMobile ? '12px' : '16px',
    width: '100%',
    minWidth: 0
  };

  const subjectLabelStyle = {
    minWidth: isMobile ? '80px' : '120px',
    fontWeight: '600',
    color: colors.dark,
    fontSize: isMobile ? '0.9rem' : '1.1rem',
    flexShrink: 0
  };

  const barContainerStyle = {
    flex: 1,
    height: isMobile ? '28px' : '32px',
    backgroundColor: colors.primaryLight,
    borderRadius: '8px',
    overflow: 'hidden',
    position: 'relative',
    minWidth: 0
  };

  const getBarStyle = (percentage) => ({
    height: '100%',
    width: `${Math.min(percentage, 100)}%`,
    backgroundColor: getBarColor(percentage),
    borderRadius: '8px',
    transition: 'width 0.5s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: isMobile ? '8px' : '12px',
    fontSize: isMobile ? '0.8rem' : '0.9rem',
    fontWeight: '700',
    color: colors.white,
    minWidth: 'fit-content'
  });

  const percentageLabelStyle = {
    minWidth: isMobile ? '40px' : '50px',
    textAlign: 'right',
    fontWeight: '700',
    color: colors.dark,
    fontSize: isMobile ? '0.9rem' : '1.1rem',
    flexShrink: 0
  };

  const getBarColor = (percentage) => {
    if (percentage >= 80) return colors.success;
    if (percentage >= 60) return colors.warning;
    return colors.danger;
  };

  // ENLARGED Stats card style
  const statCardStyle = {
    textAlign: 'center',
    padding: isMobile ? '16px 12px' : '20px 16px',
    backgroundColor: colors.primaryLight,
    borderRadius: '12px',
    border: `2px solid ${colors.borderColor}`,
    transition: 'transform 0.2s ease',
    width: '100%',
    boxSizing: 'border-box',
    minWidth: 0,
    cursor: 'pointer'
  };

  const statValueStyle = {
    fontSize: isMobile ? '1.6rem' : '2.2rem',
    fontWeight: '800',
    marginBottom: isMobile ? '6px' : '8px',
    lineHeight: '1'
  };

  const statLabelStyle = {
    fontSize: isMobile ? '0.8rem' : '0.9rem',
    color: colors.muted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    lineHeight: '1.2'
  };

  // ENLARGED Grid layout for statistics
  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
    gap: isMobile ? '14px' : '20px',
    width: '100%'
  };

  // ENLARGED Responsive grid for main content - CHANGED TO 1fr 2fr
  const mainGridStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr',
    gap: isMobile ? '20px' : '28px',
    width: '100%'
  };

  const sidebarGridStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: isMobile ? '20px' : '28px'
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <div style={headerStyle}>
          <div>
            <h1 style={titleStyle}>
              {isMobile ? 'Analytics' : 'Student Analytics Dashboard'}
            </h1>
            <p style={{ 
              color: colors.muted, 
              fontSize: isMobile ? '0.9rem' : '1.1rem',
              margin: '6px 0 0 0',
              lineHeight: '1.4'
            }}>
              Comprehensive overview of student performance and progress
            </p>
          </div>
          <button 
            style={closeButtonStyle}
            onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
            onMouseOut={(e) => e.target.style.backgroundColor = colors.danger}
            onClick={onClose}
          >
            {isMobile ? '✕ Close' : '✕ Close Dashboard'}
          </button>
        </div>

        {/* Overall Statistics */}
        <div style={cardStyle}>
          <h2 style={cardTitleStyle}>
            {isMobile ? 'Performance Summary' : 'Overall Performance Summary'}
          </h2>
          <div style={statsGridStyle}>
            <div 
              style={statCardStyle}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <div style={{...statValueStyle, color: colors.primary}}>
                {totalStudents}
              </div>
              <div style={statLabelStyle}>
                {isMobile ? 'Students' : 'Total Students'}
              </div>
            </div>
            <div 
              style={statCardStyle}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <div style={{...statValueStyle, color: colors.success}}>
                {quizCompleted}
              </div>
              <div style={statLabelStyle}>
                {isMobile ? 'Quizzes' : 'Quiz Completed'}
              </div>
            </div>
            <div 
              style={statCardStyle}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <div style={{...statValueStyle, color: colors.info}}>
                {mocktestCompleted}
              </div>
              <div style={statLabelStyle}>
                {isMobile ? 'Mock Tests' : 'Mock Tests Completed'}
              </div>
            </div>
            <div 
              style={statCardStyle}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              <div style={{...statValueStyle, color: colors.accent}}>
                {averageQuizScore}%
              </div>
              <div style={statLabelStyle}>
                {isMobile ? 'Avg Quiz' : 'Average Quiz Score'}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid - REVERSED ORDER */}
        <div style={mainGridStyle}>
          {/* Left Column - Performance Metrics (formerly sidebar) */}
          <div style={sidebarGridStyle}>
            {/* Top Student Card */}
            <div style={cardStyle}>
              <h2 style={cardTitleStyle}>
                {isMobile ? 'Top Performer' : 'Top Performing Student'}
              </h2>
              <div style={{ 
                padding: isMobile ? '16px' : '20px', 
                backgroundColor: colors.accentLight, 
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  backgroundColor: colors.accent,
                  color: colors.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  margin: '0 auto 16px auto'
                }}>
                  👑
                </div>
                <h3 style={{ 
                  color: colors.accent, 
                  margin: '0 0 12px 0', 
                  fontSize: isMobile ? '1.2rem' : '1.4rem'
                }}>
                  {topStudent.name || 'N/A'}
                </h3>
                <div style={{ 
                  fontSize: isMobile ? '1.8rem' : '2.4rem',
                  fontWeight: '800',
                  color: colors.dark,
                  marginBottom: '6px'
                }}>
                  {topStudent.averageScore || 0}%
                </div>
                <p style={{ 
                  margin: 0, 
                  color: colors.muted, 
                  fontSize: isMobile ? '0.85rem' : '1rem' 
                }}>
                  Average Score
                </p>
              </div>
            </div>

            {/* Class Average Card */}
            <div style={cardStyle}>
              <h2 style={cardTitleStyle}>
                {isMobile ? 'Class Average' : 'Overall Class Average'}
              </h2>
              <div style={{ 
                padding: isMobile ? '16px' : '20px', 
                backgroundColor: colors.primaryLight, 
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  backgroundColor: colors.primary,
                  color: colors.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  margin: '0 auto 16px auto'
                }}>
                  📊
                </div>
                <div style={{ 
                  fontSize: isMobile ? '1.8rem' : '2.4rem',
                  fontWeight: '800',
                  color: colors.dark,
                  marginBottom: '6px'
                }}>
                  {classAverage}%
                </div>
                <p style={{ 
                  margin: 0, 
                  color: colors.muted, 
                  fontSize: isMobile ? '0.85rem' : '1rem' 
                }}>
                  Across all subjects
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div style={cardStyle}>
              <h2 style={cardTitleStyle}>
                {isMobile ? 'Quick Stats' : 'Performance Metrics'}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: colors.muted, fontSize: isMobile ? '0.9rem' : '1rem' }}>Completion Rate</span>
                  <span style={{ fontWeight: '700', color: colors.primary, fontSize: isMobile ? '1rem' : '1.1rem' }}>
                    {totalStudents > 0 ? Math.round(((quizCompleted + mocktestCompleted) / (totalStudents * 2)) * 100) : 0}%
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: colors.muted, fontSize: isMobile ? '0.9rem' : '1rem' }}>Active Students</span>
                  <span style={{ fontWeight: '700', color: colors.success, fontSize: isMobile ? '1rem' : '1.1rem' }}>
                    {totalStudents}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: colors.muted, fontSize: isMobile ? '0.9rem' : '1rem' }}>Avg Progress</span>
                  <span style={{ fontWeight: '700', color: colors.accent, fontSize: isMobile ? '1rem' : '1.1rem' }}>
                    {classAverage}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Main Charts (formerly left column) */}
          <div>
            {/* Subject-wise Performance Bar Charts */}
            <div style={cardStyle}>
              <h2 style={cardTitleStyle}>
                {isMobile ? 'Subject Performance' : 'Subject-wise Average Performance'}
              </h2>
              <div style={barChartContainerStyle}>
                {Object.entries(subjectAverages).map(([subject, averageScore]) => (
                  <div key={subject} style={barItemStyle}>
                    <div style={subjectLabelStyle}>
                      {subjectNames[subject]}
                    </div>
                    <div style={barContainerStyle}>
                      <div style={getBarStyle(averageScore)}>
                        {averageScore}%
                      </div>
                    </div>
                    <div style={percentageLabelStyle}>
                      {averageScore}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Distribution */}
            <div style={cardStyle}>
              <h2 style={cardTitleStyle}>
                {isMobile ? 'Completion Rate' : 'Task Completion Rate'}
              </h2>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', 
                gap: isMobile ? '20px' : '28px',
                width: '100%'
              }}>
                {/* Quiz Performance */}
                <div style={{width: '100%', minWidth: 0}}>
                  <h3 style={{ 
                    fontSize: isMobile ? '1rem' : '1.2rem', 
                    fontWeight: '600', 
                    color: colors.primary, 
                    marginBottom: isMobile ? '14px' : '16px' 
                  }}>
                    {isMobile ? 'Quiz' : 'Quiz Completion'}
                  </h3>
                  <div style={barChartContainerStyle}>
                    <div style={barItemStyle}>
                      <div style={subjectLabelStyle}>
                        {isMobile ? 'Done' : 'Completed'}
                      </div>
                      <div style={barContainerStyle}>
                        <div style={getBarStyle((quizCompleted / totalStudents) * 100)}>
                          {quizCompleted}
                        </div>
                      </div>
                      <div style={percentageLabelStyle}>{quizCompleted}</div>
                    </div>
                    <div style={barItemStyle}>
                      <div style={subjectLabelStyle}>
                        {isMobile ? 'Pending' : 'Pending'}
                      </div>
                      <div style={barContainerStyle}>
                        <div style={{
                          ...getBarStyle(((totalStudents - quizCompleted) / totalStudents) * 100), 
                          backgroundColor: colors.muted
                        }}>
                          {totalStudents - quizCompleted}
                        </div>
                      </div>
                      <div style={percentageLabelStyle}>{totalStudents - quizCompleted}</div>
                    </div>
                  </div>
                </div>

                {/* Mock Test Performance */}
                <div style={{width: '100%', minWidth: 0}}>
                  <h3 style={{ 
                    fontSize: isMobile ? '1rem' : '1.2rem', 
                    fontWeight: '600', 
                    color: colors.primary, 
                    marginBottom: isMobile ? '14px' : '16px' 
                  }}>
                    {isMobile ? 'Mock Tests' : 'Mock Test Completion'}
                  </h3>
                  <div style={barChartContainerStyle}>
                    <div style={barItemStyle}>
                      <div style={subjectLabelStyle}>
                        {isMobile ? 'Done' : 'Completed'}
                      </div>
                      <div style={barContainerStyle}>
                        <div style={getBarStyle((mocktestCompleted / totalStudents) * 100)}>
                          {mocktestCompleted}
                        </div>
                      </div>
                      <div style={percentageLabelStyle}>{mocktestCompleted}</div>
                    </div>
                    <div style={barItemStyle}>
                      <div style={subjectLabelStyle}>
                        {isMobile ? 'Pending' : 'Pending'}
                      </div>
                      <div style={barContainerStyle}>
                        <div style={{
                          ...getBarStyle(((totalStudents - mocktestCompleted) / totalStudents) * 100), 
                          backgroundColor: colors.muted
                        }}>
                          {totalStudents - mocktestCompleted}
                        </div>
                      </div>
                      <div style={percentageLabelStyle}>{totalStudents - mocktestCompleted}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;