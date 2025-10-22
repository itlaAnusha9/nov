import React from 'react';

const Header = ({ 
  currentView, 
  selectedStudent, 
  showAnalytics, 
  setShowAnalytics, 
  handleExportResults, 
  handleBackToList,
  isMobile 
}) => {
  const headerStyle = {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: isMobile ? '16px' : '24px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
  };

  const headerContentStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: isMobile ? '12px' : '16px'
  };

  const titleSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: isMobile ? '12px' : '16px',
    flex: 1,
    minWidth: isMobile ? '100%' : 'auto'
  };

  const backButtonStyle = {
    background: 'none',
    border: 'none',
    fontSize: isMobile ? '18px' : '20px',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '8px',
    color: '#4a5568',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const titleStyle = {
    fontSize: isMobile ? '20px' : '24px',
    fontWeight: '700',
    color: '#2d3748',
    margin: 0
  };

  const subtitleStyle = {
    fontSize: isMobile ? '12px' : '14px',
    color: '#718096',
    margin: 0
  };

  const actionsStyle = {
    display: 'flex',
    gap: isMobile ? '8px' : '12px',
    alignItems: 'center',
    flexWrap: 'wrap'
  };

  const buttonStyle = {
    padding: isMobile ? '8px 12px' : '10px 16px',
    border: 'none',
    borderRadius: '8px',
    fontSize: isMobile ? '12px' : '14px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.2s ease'
  };

  const exportButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#2d5d7b',
    color: 'white'
  };

  const analyticsButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#f7fafc',
    color: '#4a5568',
    border: '1px solid #e2e8f0'
  };

  return (
    <header style={headerStyle}>
      <div style={headerContentStyle}>
        <div style={titleSectionStyle}>
          {currentView === 'details' && (
            <button 
              style={backButtonStyle}
              onClick={handleBackToList}
              onMouseOver={(e) => e.target.style.backgroundColor = '#f7fafc'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              ←
            </button>
          )}
          <div>
            <h1 style={titleStyle}>
              {currentView === 'details' 
                ? (isMobile ? 'Student Details' : `${selectedStudent?.name}'s Details`)
                : showAnalytics 
                  ? 'Analytics Dashboard' 
                  : 'Student Results'
              }
            </h1>
            <p style={subtitleStyle}>
              {currentView === 'details' 
                ? 'View and manage student performance'
                : showAnalytics 
                  ? 'Comprehensive performance analytics'
                  : 'Track and manage student progress'
              }
            </p>
          </div>
        </div>

        <div style={actionsStyle}>
          {!showAnalytics && currentView !== 'details' && (
            <>
              <button 
                style={analyticsButtonStyle}
                onClick={() => setShowAnalytics(true)}
                onMouseOver={(e) => e.target.style.backgroundColor = '#edf2f7'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#f7fafc'}
              >
                {isMobile ? '📊' : '📊 Analytics'}
              </button>
              <button 
                style={exportButtonStyle}
                onClick={handleExportResults}
                onMouseOver={(e) => e.target.style.backgroundColor = '#245267'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#2d5d7b'}
              >
                {isMobile ? '📥' : '📥 Export'}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;