// import React from 'react';

// const Sidebar = ({ isOpen, onToggle, currentView, onViewChange, currentTime }) => {
//   // Color variables
//   const colors = {
//     primary: '#2D5D7B',
//     primaryLight: 'rgba(45, 93, 123, 0.1)',
//     secondary: '#79B3D7',
//     accent: '#A62D69',
//     accentLight: 'rgba(166, 45, 105, 0.1)',
//     light: '#F4F8FB',
//     dark: '#222831',
//     success: '#3CB371',
//     danger: '#DC3545',
//     info: '#4DD0E1',
//     muted: '#B0BEC5',
//     white: '#FFFFFF',
//     borderColor: 'rgba(0, 0, 0, 0.1)',
//     shadow: '0 4px 6px rgba(0, 0, 0, 0.07)'
//   };

//   const formatTime = (date) => {
//     return date.toLocaleTimeString('en-US', { 
//       hour: '2-digit', 
//       minute: '2-digit', 
//       second: '2-digit', 
//       hour12: true 
//     });
//   };

//   const menuItems = [
//     { key: 'dashboard', label: 'Dashboard', icon: '📊' },
//     { key: 'daily', label: 'Daily Attendance', icon: '📅' },
//     { key: 'monthly', label: 'Attendance Report', icon: '📈' },
//     { key: 'userlist', label: 'Users List', icon: '👥' },
//     { key: 'students', label: 'Student Details', icon: '🎓' },
//     { key: 'parents', label: 'Parent Details', icon: '👨‍👩‍👧‍👦' },
//     { key: 'results', label: 'Student Results', icon: '📝' }
//   ];

//   // Main sidebar container
//   const sidebarStyle = {
//     position: 'fixed',
//     top: 0,
//     left: 0,
//     height: '100vh',
//     backgroundColor: colors.white,
//     borderRight: `1px solid ${colors.borderColor}`,
//     transition: 'all 0.3s ease',
//     display: 'flex',
//     flexDirection: 'column',
//     zIndex: 1000,
//     boxShadow: colors.shadow,
//     width: isOpen ? '280px' : '80px'
//   };

//   // Header section
//   const headerStyle = {
//     padding: '20px',
//     borderBottom: `1px solid ${colors.borderColor}`,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: colors.primary,
//     color: colors.white,
//     height: '80px'
//   };

//   const titleStyle = {
//     margin: 0,
//     fontSize: '20px',
//     fontWeight: '700',
//     opacity: isOpen ? 1 : 0,
//     transition: 'opacity 0.3s ease',
//     whiteSpace: 'nowrap',
//     overflow: 'hidden'
//   };

//   const toggleButtonStyle = {
//     background: 'none',
//     border: 'none',
//     color: colors.white,
//     cursor: 'pointer',
//     fontSize: '16px',
//     padding: '8px',
//     borderRadius: '6px',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     width: '32px',
//     height: '32px',
//     transition: 'background-color 0.2s ease'
//   };

//   // Navigation section
//   const navStyle = {
//     flex: 1,
//     padding: '20px 0',
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '8px'
//   };

//   const navItemStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '16px',
//     padding: '16px 20px',
//     border: 'none',
//     background: 'none',
//     cursor: 'pointer',
//     transition: 'all 0.2s ease',
//     textDecoration: 'none',
//     color: colors.dark,
//     position: 'relative',
//     width: '100%',
//     borderRadius: '0',
//     fontSize: '14px',
//     fontWeight: '500',
//     borderLeft: '4px solid transparent'
//   };

//   const activeNavItemStyle = {
//     ...navItemStyle,
//     backgroundColor: colors.primaryLight,
//     color: colors.primary,
//     borderRight: `3px solid ${colors.primary}`,
//     borderLeft: `4px solid ${colors.primary}`,
//     fontWeight: '600'
//   };

//   const navIconStyle = {
//     fontSize: '18px',
//     minWidth: '24px',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     textAlign: 'center'
//   };

//   const navTextStyle = {
//     fontSize: '14px',
//     fontWeight: '500',
//     whiteSpace: 'nowrap',
//     opacity: isOpen ? 1 : 0,
//     transition: 'opacity 0.3s ease',
//     overflow: 'hidden'
//   };

//   // Footer section
//   const footerStyle = {
//     padding: '20px',
//     borderTop: `1px solid ${colors.borderColor}`,
//     backgroundColor: colors.light,
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '16px'
//   };

//   // User info section
//   const userInfoStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '12px'
//   };

//   const userAvatarStyle = {
//     width: '40px',
//     height: '40px',
//     borderRadius: '50%',
//     backgroundColor: colors.primary,
//     color: colors.white,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: '16px',
//     fontWeight: '600',
//     flexShrink: 0
//   };

//   const userDetailsStyle = {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '4px'
//   };

//   const userNameStyle = {
//     fontSize: '14px',
//     fontWeight: '600',
//     color: colors.dark,
//     whiteSpace: 'nowrap',
//     opacity: isOpen ? 1 : 0,
//     transition: 'opacity 0.3s ease'
//   };

//   const userRoleStyle = {
//     fontSize: '12px',
//     color: colors.muted,
//     whiteSpace: 'nowrap',
//     opacity: isOpen ? 1 : 0,
//     transition: 'opacity 0.3s ease'
//   };

//   // Time and status section
//   const statusSectionStyle = {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '8px'
//   };

//   const timeDisplayStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     background: colors.primaryLight,
//     padding: '8px 12px',
//     borderRadius: '6px',
//     fontWeight: '500',
//     color: colors.primary,
//     fontSize: '12px'
//   };

//   const roleDisplayStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px',
//     background: colors.accentLight,
//     padding: '8px 12px',
//     borderRadius: '6px',
//     color: colors.accent,
//     fontWeight: '500',
//     fontSize: '12px'
//   };

//   return (
//     <div style={sidebarStyle}>
//       {/* Header */}
//       <div style={headerStyle}>
//         <h2 style={titleStyle}>Teacher Dashboard</h2>
//         <button 
//           style={toggleButtonStyle}
//           onClick={onToggle}
//           onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
//           onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
//         >
//           {isOpen ? '◀' : '▶'}
//         </button>
//       </div>
      
//       {/* Navigation */}
//       <nav style={navStyle}>
//         {menuItems.map(item => {
//           const isActive = currentView === item.key;
//           const itemStyle = isActive ? activeNavItemStyle : navItemStyle;
          
//           return (
//             <button
//               key={item.key}
//               style={itemStyle}
//               onClick={() => onViewChange(item.key)}
//               onMouseOver={(e) => {
//                 if (!isActive) {
//                   e.target.style.backgroundColor = colors.light;
//                   e.target.style.borderLeft = `4px solid ${colors.primaryLight}`;
//                 }
//               }}
//               onMouseOut={(e) => {
//                 if (!isActive) {
//                   e.target.style.backgroundColor = 'transparent';
//                   e.target.style.borderLeft = '4px solid transparent';
//                 }
//               }}
//             >
//               <span style={navIconStyle}>{item.icon}</span>
//               <span style={navTextStyle}>{item.label}</span>
//             </button>
//           );
//         })}
//       </nav>
      
//       {/* Footer */}
//       <div style={footerStyle}>
//         {/* User Info */}
//         <div style={userInfoStyle}>
//           <div style={userAvatarStyle}>T</div>
//           <div style={userDetailsStyle}>
//             <span style={userNameStyle}>Teacher</span>
//             <span style={userRoleStyle}>Administrator</span>
//           </div>
//         </div>

//         {/* Time and Status - Only show when sidebar is open */}
//         {isOpen && (
//           <div style={statusSectionStyle}>
//             <div style={timeDisplayStyle}>
//               <i className="fas fa-clock" style={{fontSize: '12px'}}></i>
//               {formatTime(currentTime)}
//             </div>
//             <div style={roleDisplayStyle}>
//               <i className="fas fa-user-shield" style={{fontSize: '12px'}}></i>
//               <span>Teacher Account</span>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Sidebar;




import React from 'react';
import { useTranslation } from 'react-i18next';

const Sidebar = ({ isOpen, onToggle, currentView, onViewChange, currentTime }) => {
  const { t, i18n } = useTranslation();
  
  // Color variables
  const colors = {
    primary: '#2D5D7B',
    primaryLight: 'rgba(45, 93, 123, 0.1)',
    secondary: '#79B3D7',
    accent: '#A62D69',
    accentLight: 'rgba(166, 45, 105, 0.1)',
    light: '#F4F8FB',
    dark: '#222831',
    success: '#3CB371',
    danger: '#DC3545',
    info: '#4DD0E1',
    muted: '#B0BEC5',
    white: '#FFFFFF',
    borderColor: 'rgba(0, 0, 0, 0.1)',
    shadow: '0 4px 6px rgba(0, 0, 0, 0.07)'
  };

  const formatTime = (date) => {
    const locale = t('sidebar.time.format', { defaultValue: 'en-US' });
    return date.toLocaleTimeString(locale, { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit', 
      hour12: true 
    });
  };

  const menuItems = [
    { key: 'dashboard', label: t('sidebar.menu.dashboard'), icon: '📊' },
    { key: 'daily', label: t('sidebar.menu.daily'), icon: '📅' },
    { key: 'monthly', label: t('sidebar.menu.monthly'), icon: '📈' },
    { key: 'userlist', label: t('sidebar.menu.userlist'), icon: '👥' },
    { key: 'students', label: t('sidebar.menu.students'), icon: '🎓' },
    { key: 'parents', label: t('sidebar.menu.parents'), icon: '👨‍👩‍👧‍👦' },
    { key: 'results', label: t('sidebar.menu.results'), icon: '📝' }
  ];

  // Main sidebar container
  const sidebarStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100vh',
    backgroundColor: colors.white,
    borderRight: `1px solid ${colors.borderColor}`,
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 1000,
    boxShadow: colors.shadow,
    width: isOpen ? '280px' : '80px'
  };

  // Header section
  const headerStyle = {
    padding: '20px',
    borderBottom: `1px solid ${colors.borderColor}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    color: colors.white,
    height: '80px'
  };

  const titleStyle = {
    margin: 0,
    fontSize: '20px',
    fontWeight: '700',
    opacity: isOpen ? 1 : 0,
    transition: 'opacity 0.3s ease',
    whiteSpace: 'nowrap',
    overflow: 'hidden'
  };

  const toggleButtonStyle = {
    background: 'none',
    border: 'none',
    color: colors.white,
    cursor: 'pointer',
    fontSize: '16px',
    padding: '8px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    transition: 'background-color 0.2s ease'
  };

  // Navigation section
  const navStyle = {
    flex: 1,
    padding: '20px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  };

  const navItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px 20px',
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textDecoration: 'none',
    color: colors.dark,
    position: 'relative',
    width: '100%',
    borderRadius: '0',
    fontSize: '14px',
    fontWeight: '500',
    borderLeft: '4px solid transparent'
  };

  const activeNavItemStyle = {
    ...navItemStyle,
    backgroundColor: colors.primaryLight,
    color: colors.primary,
    borderRight: `3px solid ${colors.primary}`,
    borderLeft: `4px solid ${colors.primary}`,
    fontWeight: '600'
  };

  const navIconStyle = {
    fontSize: '18px',
    minWidth: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center'
  };

  const navTextStyle = {
    fontSize: '14px',
    fontWeight: '500',
    whiteSpace: 'nowrap',
    opacity: isOpen ? 1 : 0,
    transition: 'opacity 0.3s ease',
    overflow: 'hidden'
  };

  // Footer section
  const footerStyle = {
    padding: '20px',
    borderTop: `1px solid ${colors.borderColor}`,
    backgroundColor: colors.light,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  };

  // User info section
  const userInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  };

  const userAvatarStyle = {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: colors.primary,
    color: colors.white,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    fontWeight: '600',
    flexShrink: 0
  };

  const userDetailsStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  };

  const userNameStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: colors.dark,
    whiteSpace: 'nowrap',
    opacity: isOpen ? 1 : 0,
    transition: 'opacity 0.3s ease'
  };

  const userRoleStyle = {
    fontSize: '12px',
    color: colors.muted,
    whiteSpace: 'nowrap',
    opacity: isOpen ? 1 : 0,
    transition: 'opacity 0.3s ease'
  };

  // Time and status section
  const statusSectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  };

  const timeDisplayStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: colors.primaryLight,
    padding: '8px 12px',
    borderRadius: '6px',
    fontWeight: '500',
    color: colors.primary,
    fontSize: '12px'
  };

  const roleDisplayStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: colors.accentLight,
    padding: '8px 12px',
    borderRadius: '6px',
    color: colors.accent,
    fontWeight: '500',
    fontSize: '12px'
  };

  return (
    <div style={sidebarStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <h2 style={titleStyle}>{t('sidebar.title')}</h2>
        <button 
          style={toggleButtonStyle}
          onClick={onToggle}
          onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>
      
      {/* Navigation */}
      <nav style={navStyle}>
        {menuItems.map(item => {
          const isActive = currentView === item.key;
          const itemStyle = isActive ? activeNavItemStyle : navItemStyle;
          
          return (
            <button
              key={item.key}
              style={itemStyle}
              onClick={() => onViewChange(item.key)}
              onMouseOver={(e) => {
                if (!isActive) {
                  e.target.style.backgroundColor = colors.light;
                  e.target.style.borderLeft = `4px solid ${colors.primaryLight}`;
                }
              }}
              onMouseOut={(e) => {
                if (!isActive) {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.borderLeft = '4px solid transparent';
                }
              }}
            >
              <span style={navIconStyle}>{item.icon}</span>
              <span style={navTextStyle}>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      {/* Footer */}
      <div style={footerStyle}>
        {/* User Info */}
        <div style={userInfoStyle}>
          <div style={userAvatarStyle}>T</div>
          <div style={userDetailsStyle}>
            <span style={userNameStyle}>{t('sidebar.user.name')}</span>
            <span style={userRoleStyle}>{t('sidebar.user.role')}</span>
          </div>
        </div>

        {/* Time and Status - Only show when sidebar is open */}
        {isOpen && (
          <div style={statusSectionStyle}>
            <div style={timeDisplayStyle}>
              <i className="fas fa-clock" style={{fontSize: '12px'}}></i>
              {formatTime(currentTime)}
            </div>
            <div style={roleDisplayStyle}>
              <i className="fas fa-user-shield" style={{fontSize: '12px'}}></i>
              <span>{t('sidebar.user.account')}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;