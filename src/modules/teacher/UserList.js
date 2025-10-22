import React, { useState } from 'react';

const UserList = ({ onViewChange }) => {
  const [selectedView, setSelectedView] = useState('students');

  // Color variables from original code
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

  const handleOpenDetails = () => {
    onViewChange(selectedView);
  };

  // Main container style
  const containerStyle = {
    padding: '24px',
    backgroundColor: colors.light,
    minHeight: '100vh',
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'Arial, sans-serif'
  };

  // Content card style
  const contentCardStyle = {
    backgroundColor: colors.white,
    borderRadius: '16px',
    padding: '30px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.12)',
    border: `1px solid ${colors.borderColor}`,
    marginBottom: '20px',
    width: '100%',
    boxSizing: 'border-box'
  };

  // Header styles
  const headerStyle = {
    marginBottom: '30px',
    textAlign: 'center',
    width: '100%'
  };

  const titleStyle = {
    margin: '0 0 12px 0',
    color: colors.dark,
    fontSize: '32px',
    fontWeight: '700',
    textShadow: '0 2px 4px rgba(0,0,0,0.1)',
    lineHeight: '1.2'
  };

  const subtitleStyle = {
    margin: 0,
    color: colors.muted,
    fontSize: '18px',
    fontWeight: '500',
    lineHeight: '1.4'
  };

  // Tab selector styles
  const tabContainerStyle = {
    display: 'flex',
    gap: '16px',
    marginBottom: '30px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    width: '100%'
  };

  const baseButtonStyle = {
    padding: '16px 32px',
    border: `2px solid ${colors.borderColor}`,
    borderRadius: '12px',
    backgroundColor: colors.white,
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    minWidth: '200px',
    justifyContent: 'center',
    boxSizing: 'border-box',
    textAlign: 'center',
    color: colors.dark,
    flex: '1 1 auto',
    maxWidth: '250px'
  };

  const activeButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
    color: colors.primary,
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(45, 93, 123, 0.25)'
  };

  // Content section styles
  const contentSectionStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    marginBottom: '30px',
    width: '100%',
    boxSizing: 'border-box'
  };

  const columnStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    width: '100%',
    minWidth: 0
  };

  // Feature card styles
  const featureCardStyle = {
    backgroundColor: colors.white,
    border: `1px solid ${colors.borderColor}`,
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    transition: 'all 0.3s ease',
    width: '100%',
    boxSizing: 'border-box',
    height: 'fit-content'
  };

  const featureTitleStyle = {
    margin: '0 0 16px 0',
    color: colors.dark,
    fontSize: '20px',
    fontWeight: '700',
    borderBottom: `2px solid ${colors.primaryLight}`,
    paddingBottom: '8px',
    lineHeight: '1.3'
  };

  const featureListStyle = {
    margin: 0,
    paddingLeft: '20px',
    color: colors.dark,
    fontSize: '15px',
    lineHeight: '1.6',
    width: '100%'
  };

  const featureListItemStyle = {
    marginBottom: '10px',
    padding: '4px 0',
    lineHeight: '1.5'
  };

  // Stats section style
  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    marginTop: '20px',
    width: '100%'
  };

  const statCardStyle = {
    backgroundColor: colors.primaryLight,
    border: `1px solid ${colors.primary}`,
    borderRadius: '10px',
    padding: '20px',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    width: '100%',
    boxSizing: 'border-box',
    minHeight: '80px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const statNumberStyle = {
    fontSize: '28px',
    fontWeight: '700',
    color: colors.primary,
    margin: '0 0 8px 0',
    textShadow: '0 2px 4px rgba(0,0,0,0.1)',
    lineHeight: '1.1'
  };

  const statLabelStyle = {
    fontSize: '14px',
    color: colors.dark,
    margin: 0,
    fontWeight: '600',
    lineHeight: '1.2'
  };

  // Action button style
  const actionButtonStyle = {
    padding: '16px 40px',
    backgroundColor: colors.primary,
    color: colors.white,
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(45, 93, 123, 0.3)',
    marginTop: '20px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    width: 'auto',
    minWidth: '280px'
  };

  // Quick access cards style
  const quickAccessGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    marginTop: '20px',
    width: '100%'
  };

  const quickAccessCardStyle = {
    backgroundColor: colors.light,
    border: `1px solid ${colors.borderColor}`,
    borderRadius: '10px',
    padding: '16px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    width: '100%',
    boxSizing: 'border-box',
    minHeight: '60px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const quickAccessTitleStyle = {
    margin: '0 0 8px 0',
    color: colors.primary,
    fontSize: '14px',
    fontWeight: '600',
    lineHeight: '1.2'
  };

  const quickAccessDescStyle = {
    margin: 0,
    color: colors.muted,
    fontSize: '12px',
    fontWeight: '500',
    lineHeight: '1.2'
  };

  return (
    <div style={containerStyle}>
      {/* Main Content Card */}
      <div style={contentCardStyle}>
        {/* Header */}
        <div style={headerStyle}>
          <h1 style={titleStyle}>User Management</h1>
          <p style={subtitleStyle}>Manage students and parent information</p>
        </div>

        {/* Tab Selector */}
        <div style={tabContainerStyle}>
          <button 
            style={selectedView === 'students' ? activeButtonStyle : baseButtonStyle}
            onClick={() => setSelectedView('students')}
            onMouseOver={(e) => {
              if (selectedView !== 'students') {
                e.currentTarget.style.backgroundColor = colors.light;
                e.currentTarget.style.borderColor = colors.primary;
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(45, 93, 123, 0.2)';
              }
            }}
            onMouseOut={(e) => {
              if (selectedView !== 'students') {
                e.currentTarget.style.backgroundColor = colors.white;
                e.currentTarget.style.borderColor = colors.borderColor;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            👨‍🎓 Student Details
          </button>
          <button 
            style={selectedView === 'parents' ? activeButtonStyle : baseButtonStyle}
            onClick={() => setSelectedView('parents')}
            onMouseOver={(e) => {
              if (selectedView !== 'parents') {
                e.currentTarget.style.backgroundColor = colors.light;
                e.currentTarget.style.borderColor = colors.primary;
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(45, 93, 123, 0.2)';
              }
            }}
            onMouseOut={(e) => {
              if (selectedView !== 'parents') {
                e.currentTarget.style.backgroundColor = colors.white;
                e.currentTarget.style.borderColor = colors.borderColor;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            👨‍👩‍👧‍👦 Parent Details
          </button>
        </div>

        {/* Main Content */}
        {selectedView === 'students' ? (
          <div style={{ width: '100%' }}>
            {/* Content Grid */}
            <div style={contentSectionStyle}>
              {/* Left Column */}
              <div style={columnStyle}>
                {/* Student Details Management */}
                <div style={featureCardStyle}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
                  }}
                >
                  <h3 style={featureTitleStyle}>Student Details Management</h3>
                  <p style={{ 
                    margin: '0 0 20px 0', 
                    color: colors.muted, 
                    fontSize: '15px', 
                    lineHeight: '1.6',
                    fontStyle: 'italic'
                  }}>
                    Comprehensive student information management system with advanced features
                  </p>
                  
                  <div style={statsGridStyle}>
                    <div style={statCardStyle}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = colors.secondary;
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = colors.primaryLight;
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <div style={statNumberStyle}>1,247</div>
                      <div style={statLabelStyle}>Total Students</div>
                    </div>
                    <div style={statCardStyle}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = colors.secondary;
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = colors.primaryLight;
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <div style={statNumberStyle}>89%</div>
                      <div style={statLabelStyle}>Active</div>
                    </div>
                    <div style={statCardStyle}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = colors.secondary;
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = colors.primaryLight;
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <div style={statNumberStyle}>156</div>
                      <div style={statLabelStyle}>New This Month</div>
                    </div>
                  </div>
                </div>

                {/* Student Details */}
                <div style={featureCardStyle}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
                  }}
                >
                  <h3 style={featureTitleStyle}>Student Details</h3>
                  <ul style={featureListStyle}>
                    <li style={featureListItemStyle}><strong style={{color: colors.primary}}>Personal Details:</strong> Name, email, phone, and contact information</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.primary}}>Academic Information:</strong> Course enrollment and academic progress</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.primary}}>Status Management:</strong> Active/inactive student status tracking</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.primary}}>Administrative Tools:</strong> Edit, delete, and bulk operations</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.primary}}>Data Export:</strong> Export student data to Excel/CSV formats</li>
                  </ul>
                </div>

                {/* Quick Access */}
                <div style={featureCardStyle}>
                  <h3 style={featureTitleStyle}>Quick Access</h3>
                  <div style={quickAccessGridStyle}>
                    <div style={quickAccessCardStyle}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = colors.primaryLight;
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = colors.light;
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={quickAccessTitleStyle}>Attendance Report</div>
                      <div style={quickAccessDescStyle}>View student attendance</div>
                    </div>
                    <div style={quickAccessCardStyle}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = colors.primaryLight;
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = colors.light;
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={quickAccessTitleStyle}>Student Results</div>
                      <div style={quickAccessDescStyle}>Academic performance</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div style={columnStyle}>
                {/* Data Export */}
                <div style={featureCardStyle}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
                  }}
                >
                  <h3 style={featureTitleStyle}>Data Export</h3>
                  <ul style={featureListStyle}>
                    <li style={featureListItemStyle}><strong style={{color: colors.accent}}>Student Details:</strong> Name, email, phone, and contact information</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.accent}}>Academic Information:</strong> Course enrollment and academic progress</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.accent}}>Status Management:</strong> Active/inactive student status tracking</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.accent}}>Administrative Tools:</strong> Edit, delete, and bulk operations</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.accent}}>Data Export:</strong> Export student data to Excel/CSV formats</li>
                  </ul>
                </div>

                {/* Student Results */}
                <div style={featureCardStyle}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
                  }}
                >
                  <h3 style={featureTitleStyle}>Student Results</h3>
                  <ul style={featureListStyle}>
                    <li style={featureListItemStyle}>📊 Performance Analytics</li>
                    <li style={featureListItemStyle}>📋 Attendance Tracking</li>
                    <li style={featureListItemStyle}>📁 Document Management</li>
                  </ul>
                </div>

                {/* Empty space where Teacher Administrator was removed */}
                <div style={{...featureCardStyle, opacity: 0, border: 'none', boxShadow: 'none', backgroundColor: 'transparent'}}>
                  {/* This is an invisible placeholder to maintain layout */}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div style={{ textAlign: 'center', marginTop: '30px', width: '100%' }}>
              <button 
                style={actionButtonStyle}
                onClick={handleOpenDetails}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#245267';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(45, 93, 123, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = colors.primary;
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(45, 93, 123, 0.3)';
                }}
              >
                Open Student Management
              </button>
            </div>
          </div>
        ) : (
          <div style={{ width: '100%' }}>
            {/* Parent Details Content - Similar structure but for parents */}
            <div style={contentSectionStyle}>
              <div style={columnStyle}>
                <div style={featureCardStyle}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
                  }}
                >
                  <h3 style={featureTitleStyle}>Parent Details Management</h3>
                  <p style={{ 
                    margin: '0 0 20px 0', 
                    color: colors.muted, 
                    fontSize: '15px', 
                    lineHeight: '1.6',
                    fontStyle: 'italic'
                  }}>
                    Complete parent information system with student performance integration
                  </p>
                  
                  <div style={statsGridStyle}>
                    <div style={statCardStyle}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = colors.secondary;
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = colors.primaryLight;
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <div style={statNumberStyle}>956</div>
                      <div style={statLabelStyle}>Total Parents</div>
                    </div>
                    <div style={statCardStyle}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = colors.secondary;
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = colors.primaryLight;
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <div style={statNumberStyle}>92%</div>
                      <div style={statLabelStyle}>Active</div>
                    </div>
                    <div style={statCardStyle}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = colors.secondary;
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = colors.primaryLight;
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <div style={statNumberStyle}>78</div>
                      <div style={statLabelStyle}>New This Month</div>
                    </div>
                  </div>
                </div>

                <div style={featureCardStyle}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
                  }}
                >
                  <h3 style={featureTitleStyle}>Parent Profiles</h3>
                  <ul style={featureListStyle}>
                    <li style={featureListItemStyle}><strong style={{color: colors.primary}}>Personal Information:</strong> Name, email, phone, and address</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.primary}}>Student Connections:</strong> Linked student relationships</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.primary}}>Contact Preferences:</strong> Communication methods</li>
                    <li style={featureListItemStyle}><strong style={{color: colors.primary}}>Access Management:</strong> Portal access and permissions</li>
                  </ul>
                </div>
              </div>

              <div style={columnStyle}>
                <div style={featureCardStyle}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
                  }}
                >
                  <h3 style={featureTitleStyle}>Monitoring Tools</h3>
                  <ul style={featureListStyle}>
                    <li style={featureListItemStyle}>📈 Academic Monitoring</li>
                    <li style={featureListItemStyle}>📊 Progress Reports</li>
                    <li style={featureListItemStyle}>📅 Attendance Alerts</li>
                    <li style={featureListItemStyle}>🔔 Grade Updates</li>
                  </ul>
                </div>

                <div style={featureCardStyle}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
                  }}
                >
                  <h3 style={featureTitleStyle}>Communication</h3>
                  <ul style={featureListStyle}>
                    <li style={featureListItemStyle}>💬 Direct Messaging</li>
                    <li style={featureListItemStyle}>📢 Event Notifications</li>
                    <li style={featureListItemStyle}>📨 Progress Alerts</li>
                    <li style={featureListItemStyle}>🏫 Announcement Center</li>
                  </ul>
                </div>

                {/* Empty space where Teacher Administrator was removed */}
                <div style={{...featureCardStyle, opacity: 0, border: 'none', boxShadow: 'none', backgroundColor: 'transparent'}}>
                  {/* This is an invisible placeholder to maintain layout */}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div style={{ textAlign: 'center', marginTop: '30px', width: '100%' }}>
              <button 
                style={actionButtonStyle}
                onClick={handleOpenDetails}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#245267';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(45, 93, 123, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = colors.primary;
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(45, 93, 123, 0.3)';
                }}
              >
                Open Parent Management
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserList;