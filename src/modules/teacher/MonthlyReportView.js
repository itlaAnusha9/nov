import React, { useState, useEffect } from 'react';

const colors = {
  primary: '#2D5D7B',
  success: '#3CB371',
  danger: '#DC3545',
  accent: '#A62D69',
  light: '#F4F8FB',
  white: '#FFFFFF',
  dark: '#222831',
  muted: '#B0BEC5',
  borderColor: 'rgba(0, 0, 0, 0.1)',
  shadow: '0 4px 6px rgba(0, 0, 0, 0.07)'
};

const MonthlyReportView = ({ setCurrentView, onBackToDashboard }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().substring(0, 7));
  const [monthlyReport, setMonthlyReport] = useState(null);
  const [monthlyChartData, setMonthlyChartData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [attendanceHistory, setAttendanceHistory] = useState({});

  const initialStudents = [
    { id: 1, name: 'Aarav Sharma', phone: '+91 98765 43210', email: 'aarav.sharma@gmail.com', studentId: 'STU001' },
    { id: 2, name: 'Vihaan Patel', phone: '+91 87654 32109', email: 'vihaan.patel@yahoo.com', studentId: 'STU002' },
    { id: 3, name: 'Aditya Singh', phone: '+91 76543 21098', email: 'aditya.singh@hotmail.com', studentId: 'STU003' },
    { id: 4, name: 'Sanya Reddy', phone: '+91 65432 10987', email: 'sanya.reddy@gmail.com', studentId: 'STU004' },
    { id: 5, name: 'Ananya Kumar', phone: '+91 94321 09876', email: 'ananya.kumar@yahoo.com', studentId: 'STU005' },
    { id: 6, name: 'Reyansh Gupta', phone: '+91 83210 98765', email: 'reyansh.gupta@gmail.com', studentId: 'STU006' },
    { id: 7, name: 'Ishaan Joshi', phone: '+91 72109 87654', email: 'ishaan.joshi@hotmail.com', studentId: 'STU007' },
    { id: 8, name: 'Myra Desai', phone: '+91 61098 76543', email: 'myra.desai@gmail.com', studentId: 'STU008' },
    { id: 9, name: 'Sai Iyer', phone: '+91 50987 65432', email: 'sai.iyer@yahoo.com', studentId: 'STU009' },
    { id: 10, name: 'Diya Choudhary', phone: '+91 49876 54321', email: 'diya.choudhary@gmail.com', studentId: 'STU010' }
  ];

  useEffect(() => {
    const sampleHistory = {};
    for (let i = 0; i < 20; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      sampleHistory[dateStr] = initialStudents.map(student => ({
        ...student,
        status: Math.random() > 0.2 ? 'present' : Math.random() > 0.5 ? 'late' : 'absent',
        checkInTime: new Date(date.setHours(8 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 60)))
      }));
    }
    setAttendanceHistory(sampleHistory);
  }, []);

  useEffect(() => {
    generateMonthlyChart();
  }, [selectedMonth, attendanceHistory]);

  const generateMonthlyChart = () => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const daysInMonth = new Date(year, month, 0).getDate();
    const today = new Date();

    const dailyStats = [];
    let totalPresent = 0;
    let totalAbsent = 0;
    let totalLate = 0;

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${selectedMonth}-${day.toString().padStart(2, '0')}`;
      const currentDate = new Date(dateStr);
      const dayData = attendanceHistory[dateStr];

      if (dayData && currentDate <= today) {
        const present = dayData.filter(s => s.status === 'present').length;
        const absent = dayData.filter(s => s.status === 'absent').length;
        const late = dayData.filter(s => s.status === 'late').length;
        const total = dayData.length;

        totalPresent += present;
        totalAbsent += absent;
        totalLate += late;

        dailyStats.push({
          day: day,
          date: dateStr,
          present,
          absent,
          late,
          total,
          percentage: Math.round((present + late) / total * 100) || 0,
          isWeekend: currentDate.getDay() === 0 || currentDate.getDay() === 6,
          isFuture: currentDate > today
        });
      } else {
        const isFuture = currentDate > today;
        dailyStats.push({
          day: day,
          date: dateStr,
          present: 0,
          absent: isFuture ? 0 : initialStudents.length,
          late: 0,
          total: initialStudents.length,
          percentage: isFuture ? 0 : 0,
          isWeekend: currentDate.getDay() === 0 || currentDate.getDay() === 6,
          isFuture: isFuture
        });
      }
    }

    const monthStats = {
      totalPresent,
      totalAbsent,
      totalLate,
      overallPercentage: Math.round((totalPresent + totalLate) / (totalPresent + totalAbsent + totalLate) * 100) || 0,
      totalDays: dailyStats.filter(day => !day.isFuture).length
    };

    setMonthlyChartData({
      dailyStats,
      monthStats
    });
  };

  const generateMonthlyReport = () => {
    setIsLoading(true);
    setTimeout(() => {
      const monthData = Object.entries(attendanceHistory)
        .filter(([date]) => date.startsWith(selectedMonth))
        .reduce((acc, [date, dayAttendance]) => {
          dayAttendance.forEach(student => {
            if (!acc[student.id]) acc[student.id] = { ...student, present: 0, absent: 0, late: 0, totalDays: 0 };
            acc[student.id][student.status]++;
            acc[student.id].totalDays++;
          });
          return acc;
        }, {});

      const reportData = Object.values(monthData).map(student => ({
        ...student,
        attendancePercentage: Math.round(((student.present + student.late) / student.totalDays) * 100)
      }));

      const overallStats = reportData.reduce((acc, student) => {
        acc.totalPresent += student.present;
        acc.totalAbsent += student.absent;
        acc.totalLate += student.late;
        return acc;
      }, { totalPresent: 0, totalAbsent: 0, totalLate: 0 });

      overallStats.overallPercentage = Math.round(((overallStats.totalPresent + overallStats.totalLate) / (overallStats.totalPresent + overallStats.totalAbsent + overallStats.totalLate)) * 100);
      setMonthlyReport({ students: reportData, overallStats, month: selectedMonth });
      setIsLoading(false);
      setShowReport(true);
    }, 1000);
  };

  const goBackToCharts = () => {
    setShowReport(false);
    setMonthlyReport(null);
  };

  const handleBackToDashboard = () => {
    if (onBackToDashboard && typeof onBackToDashboard === 'function') {
      onBackToDashboard();
    } else if (setCurrentView && typeof setCurrentView === 'function') {
      setCurrentView('dashboard');
    } else {
      console.error('No navigation function provided. Please provide either onBackToDashboard or setCurrentView prop.');
      window.location.reload();
    }
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const formatMonth = (monthString) => {
    const [year, month] = monthString.split('-');
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const getDayName = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const getDayInitial = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'narrow' });
  };

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      background: colors.light,
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <section style={{
        background: colors.white,
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: colors.shadow,
        width: '100%',
        minHeight: 'calc(100vh - 40px)',
        boxSizing: 'border-box'
      }}>
        {/* Header Section with Back Button */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          paddingBottom: '1.5rem',
          borderBottom: `2px solid ${colors.primary}20`,
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem'
          }}>
            <button
              onClick={handleBackToDashboard}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                border: `2px solid ${colors.primary}`,
                borderRadius: '8px',
                background: colors.white,
                color: colors.primary,
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.9rem',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.background = colors.primary;
                e.target.style.color = colors.white;
              }}
              onMouseOut={(e) => {
                e.target.style.background = colors.white;
                e.target.style.color = colors.primary;
              }}
            >
              <i className="fas fa-arrow-left"></i>
              Back to Dashboard
            </button>
            <h2 style={{
              color: colors.primary,
              fontSize: '1.75rem',
              fontWeight: 700,
              margin: 0
            }}>
              Monthly Student Report
            </h2>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            flexWrap: 'wrap'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '0.5rem'
            }}>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                style={{
                  padding: '0.75rem 1rem',
                  border: `1px solid ${colors.borderColor}`,
                  borderRadius: '8px',
                  fontSize: '1rem',
                  background: colors.white,
                  color: colors.dark,
                  minWidth: '200px',
                  fontWeight: '600',
                  boxSizing: 'border-box'
                }}
              />
              <span style={{
                fontSize: '0.9rem',
                color: colors.muted,
                fontWeight: '600'
              }}>
                {formatMonth(selectedMonth)}
              </span>
            </div>
            {showReport ? (
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={goBackToCharts}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    border: `2px solid ${colors.primary}`,
                    borderRadius: '8px',
                    background: colors.light,
                    color: colors.primary,
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = colors.primary;
                    e.target.style.color = colors.white;
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = colors.light;
                    e.target.style.color = colors.primary;
                  }}
                >
                  <i className="fas fa-arrow-left"></i>
                  Back to Charts
                </button>
                <button
                  onClick={() => {
                    if (monthlyReport) {
                      const csvContent = "data:text/csv;charset=utf-8," +
                        "Student Name,Student ID,Present Days,Absent Days,Late Days,Total Days,Attendance %\n" +
                        monthlyReport.students.map(student =>
                          `"${student.name}","${student.studentId}","${student.present}","${student.absent}","${student.late}","${student.totalDays}","${student.attendancePercentage}%"`
                        ).join("\n");

                      const encodedUri = encodeURI(csvContent);
                      const link = document.createElement("a");
                      link.setAttribute("href", encodedUri);
                      link.setAttribute("download", `monthly_report_${selectedMonth}.csv`);
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    border: 'none',
                    borderRadius: '8px',
                    background: `linear-gradient(135deg, ${colors.accent}, #c2347a)`,
                    color: colors.white,
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'transform 0.2s ease',
                    boxShadow: '0 4px 12px rgba(166, 45, 105, 0.3)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 16px rgba(166, 45, 105, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(166, 45, 105, 0.3)';
                  }}
                >
                  <i className="fas fa-file-export"></i>
                  Export Report
                </button>
              </div>
            ) : (
              <button
                onClick={generateMonthlyReport}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  border: 'none',
                  borderRadius: '8px',
                  background: `linear-gradient(135deg, ${colors.primary}, #3a6d8c)`,
                  color: colors.white,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  transition: 'transform 0.2s ease',
                  boxShadow: '0 4px 12px rgba(45, 93, 123, 0.3)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 16px rgba(45, 93, 123, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 12px rgba(45, 93, 123, 0.3)';
                }}
              >
                <i className="fas fa-file-alt"></i>
                Generate Report
              </button>
            )}
          </div>
        </div>

        {!showReport ? (
          <div style={{ width: '100%' }}>
            {/* Welcome Card */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              background: `linear-gradient(135deg, ${colors.light}, ${colors.light})`,
              padding: '2rem',
              borderRadius: '16px',
              marginBottom: '2rem',
              borderLeft: `6px solid ${colors.primary}`,
              width: '100%'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: colors.primary,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                color: colors.white
              }}>
                <i className="fas fa-chart-line"></i>
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{
                  color: colors.primary,
                  fontSize: '1.5rem',
                  marginBottom: '0.5rem',
                  fontWeight: 700
                }}>
                  Monthly Analytics Dashboard
                </h3>
                <p style={{
                  color: colors.muted,
                  fontSize: '1rem',
                  lineHeight: '1.5'
                }}>
                  Visualize attendance patterns and trends for {formatMonth(selectedMonth)}.
                  Track daily performance and get insights into student attendance behavior.
                </p>
              </div>
            </div>

            {monthlyChartData && (
              <>
                {/* Overview Cards */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1.5rem',
                  marginBottom: '2rem',
                  width: '100%'
                }}>
                  {[
                    { value: `${monthlyChartData.monthStats.overallPercentage}%`, label: 'OVERALL ATTENDANCE', icon: 'calendar-check', color: colors.primary, bg: 'primary' },
                    { value: monthlyChartData.monthStats.totalPresent, label: 'PRESENT DAYS', icon: 'user-check', color: colors.success, bg: 'success' },
                    { value: monthlyChartData.monthStats.totalLate, label: 'LATE DAYS', icon: 'clock', color: colors.accent, bg: 'accent' },
                    { value: monthlyChartData.monthStats.totalAbsent, label: 'ABSENT DAYS', icon: 'user-times', color: colors.danger, bg: 'danger' }
                  ].map((stat, idx) => (
                    <div key={stat.label} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1.5rem',
                      borderRadius: '12px',
                      color: colors.white,
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                      background: `linear-gradient(135deg, ${stat.color}, ${stat.bg === 'primary' ? '#3a6d8c' : stat.bg === 'success' ? '#4cd471' : stat.bg === 'accent' ? '#c2347a' : '#e57373'})`,
                      transition: 'transform 0.3s ease',
                      cursor: 'pointer'
                    }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-3px)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'rgba(255, 255, 255, 0.25)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        backdropFilter: 'blur(10px)'
                      }}>
                        <i className={`fas fa-${stat.icon}`}></i>
                      </div>
                      <div>
                        <div style={{
                          fontSize: '2rem',
                          fontWeight: 700,
                          lineHeight: 1,
                          marginBottom: '0.25rem'
                        }}>
                          {stat.value}
                        </div>
                        <div style={{
                          fontSize: '0.8rem',
                          opacity: 0.9,
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}>
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Daily Attendance Trend Chart */}
                <div style={{
                  background: colors.white,
                  padding: '2rem',
                  borderRadius: '12px',
                  border: `1px solid ${colors.borderColor}`,
                  marginBottom: '2rem',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                  width: '100%'
                }}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{
                      color: colors.primary,
                      fontSize: '1.3rem',
                      marginBottom: '0.25rem',
                      fontWeight: 700
                    }}>
                      Daily Attendance Trend
                    </h4>
                    <span style={{
                      color: colors.muted,
                      fontSize: '0.9rem'
                    }}>
                      Attendance percentage for each day of {formatMonth(selectedMonth)}
                    </span>
                  </div>

                  {/* Bar Chart Container */}
                  <div style={{
                    marginBottom: '2rem',
                    width: '100%',
                    overflowX: 'auto'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'end',
                      gap: '3px',
                      height: '150px',
                      padding: '1rem 0',
                      position: 'relative',
                      minWidth: '1000px'
                    }}>
                      {monthlyChartData.dailyStats.map(day => (
                        <div
                          key={day.day}
                          style={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'end',
                            height: '100%',
                            position: 'relative'
                          }}
                        >
                          {/* Bar */}
                          <div
                            style={{
                              width: '85%',
                              background: day.isFuture ? colors.muted :
                                day.percentage >= 80 ? colors.success :
                                  day.percentage >= 60 ? colors.accent : colors.danger,
                              borderRadius: '4px 4px 0 0',
                              minHeight: '20px',
                              height: `${Math.max(day.percentage, 5)}%`,
                              opacity: day.isFuture ? 0.3 : 0.9,
                              transition: 'all 0.3s ease',
                              cursor: 'pointer',
                              position: 'relative'
                            }}
                            title={`${getDayName(day.date)}, Day ${day.day} - ${day.percentage}% Attendance (${day.present} Present, ${day.late} Late, ${day.absent} Absent)`}
                            onMouseOver={(e) => {
                              if (!day.isFuture) {
                                e.target.style.opacity = '1';
                                e.target.style.transform = 'scale(1.05)';
                              }
                            }}
                            onMouseOut={(e) => {
                              if (!day.isFuture) {
                                e.target.style.opacity = '0.9';
                                e.target.style.transform = 'scale(1)';
                              }
                            }}
                          >
                            {/* Percentage Label on Bar */}
                            {day.percentage > 0 && !day.isFuture && (
                              <div style={{
                                position: 'absolute',
                                top: '-25px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                fontSize: '0.7rem',
                                fontWeight: '700',
                                color: colors.dark,
                                background: colors.white,
                                padding: '2px 6px',
                                borderRadius: '4px',
                                border: `1px solid ${colors.borderColor}`,
                                whiteSpace: 'nowrap',
                                boxShadow: '0 1px 4px rgba(0, 0, 0, 0.1)'
                              }}>
                                {day.percentage}%
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Day Numbers and Names */}
                    <div style={{
                      display: 'flex',
                      gap: '3px',
                      marginTop: '0.5rem',
                      minWidth: '1000px'
                    }}>
                      {monthlyChartData.dailyStats.map(day => (
                        <div
                          key={day.day}
                          style={{
                            flex: 1,
                            textAlign: 'center',
                            fontSize: '0.8rem',
                            fontWeight: '600',
                            color: day.isWeekend ? colors.accent : colors.dark,
                            opacity: day.isFuture ? 0.4 : 1,
                            padding: '0.25rem 0'
                          }}
                        >
                          {day.day}
                        </div>
                      ))}
                    </div>

                    <div style={{
                      display: 'flex',
                      gap: '3px',
                      marginTop: '0.25rem',
                      minWidth: '1000px'
                    }}>
                      {monthlyChartData.dailyStats.map(day => (
                        <div
                          key={day.day}
                          style={{
                            flex: 1,
                            textAlign: 'center',
                            fontSize: '0.7rem',
                            color: day.isWeekend ? colors.accent : colors.muted,
                            opacity: day.isFuture ? 0.4 : 1,
                            fontWeight: day.isWeekend ? '600' : '500',
                            padding: '0.1rem 0'
                          }}
                        >
                          {getDayInitial(day.date)}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Legend */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '1.5rem',
                    fontSize: '0.8rem',
                    color: colors.muted,
                    paddingTop: '1rem',
                    borderTop: `1px solid ${colors.borderColor}`,
                    flexWrap: 'wrap'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <div style={{
                        width: '12px',
                        height: '12px',
                        background: colors.success,
                        borderRadius: '2px'
                      }}></div>
                      <span style={{ fontWeight: '600' }}>80-100% (Excellent)</span>
                    </div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <div style={{
                        width: '12px',
                        height: '12px',
                        background: colors.accent,
                        borderRadius: '2px'
                      }}></div>
                      <span style={{ fontWeight: '600' }}>60-79% (Good)</span>
                    </div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <div style={{
                        width: '12px',
                        height: '12px',
                        background: colors.danger,
                        borderRadius: '2px'
                      }}></div>
                      <span style={{ fontWeight: '600' }}>Below 60% (Needs Improvement)</span>
                    </div>
                  </div>
                </div>

                {/* Status Distribution */}
                <div style={{
                  background: colors.white,
                  padding: '2rem',
                  borderRadius: '12px',
                  border: `1px solid ${colors.borderColor}`,
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                  width: '100%'
                }}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{
                      color: colors.primary,
                      fontSize: '1.3rem',
                      marginBottom: '0.25rem',
                      fontWeight: 700
                    }}>
                      Attendance Distribution
                    </h4>
                    <span style={{
                      color: colors.muted,
                      fontSize: '0.9rem'
                    }}>
                      Overall status breakdown for the entire month
                    </span>
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}>
                    {[
                      { type: 'PRESENT', value: monthlyChartData.monthStats.totalPresent, color: colors.success },
                      { type: 'LATE', value: monthlyChartData.monthStats.totalLate, color: colors.accent },
                      { type: 'ABSENT', value: monthlyChartData.monthStats.totalAbsent, color: colors.danger }
                    ].map(item => {
                      const total = monthlyChartData.monthStats.totalPresent + monthlyChartData.monthStats.totalLate + monthlyChartData.monthStats.totalAbsent;
                      const percentage = total > 0 ? (item.value / total) * 100 : 0;
                      return (
                        <div key={item.type} style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1rem'
                        }}>
                          <div style={{
                            height: '24px',
                            borderRadius: '12px',
                            background: `linear-gradient(90deg, ${item.color}, ${item.type === 'PRESENT' ? '#4cd471' : item.type === 'LATE' ? '#c2347a' : '#e57373'})`,
                            width: `${percentage}%`,
                            minWidth: '50px',
                            transition: 'width 0.5s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: colors.white,
                            fontSize: '0.8rem',
                            fontWeight: '700',
                            boxShadow: '0 1px 4px rgba(0, 0, 0, 0.1)'
                          }}>
                            {Math.round(percentage)}%
                          </div>
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flex: 1,
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            textTransform: 'uppercase'
                          }}>
                            <span style={{
                              color: item.color,
                              fontSize: '0.9rem'
                            }}>
                              {item.type}
                            </span>
                            <span style={{
                              color: colors.muted,
                              fontSize: '1rem'
                            }}>
                              {item.value} days
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        ) : (
          <>
            {/* Report View */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem',
              width: '100%'
            }}>
              {[
                { value: monthlyReport.students.length, label: 'TOTAL STUDENTS', icon: 'user-graduate', color: colors.primary },
                { value: `${monthlyReport.overallStats.overallPercentage}%`, label: 'OVERALL ATTENDANCE', icon: 'chart-line', color: colors.primary },
                { value: monthlyReport.overallStats.totalPresent, label: 'PRESENT DAYS', icon: 'user-check', color: colors.success },
                { value: monthlyReport.overallStats.totalLate, label: 'LATE DAYS', icon: 'business-time', color: colors.accent }
              ].map((stat, idx) => (
                <div key={stat.label} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.5rem',
                  background: colors.white,
                  borderRadius: '12px',
                  borderLeft: `6px solid ${stat.color}`,
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  transition: 'transform 0.3s ease'
                }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    background: `${stat.color}20`,
                    color: stat.color
                  }}>
                    <i className={`fas fa-${stat.icon}`}></i>
                  </div>
                  <div>
                    <div style={{
                      fontSize: '2rem',
                      fontWeight: 700,
                      color: colors.dark,
                      lineHeight: 1,
                      marginBottom: '0.25rem'
                    }}>
                      {stat.value}
                    </div>
                    <div style={{
                      color: colors.muted,
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {isLoading && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                padding: '2rem',
                background: colors.light,
                borderRadius: '8px',
                color: colors.primary,
                fontWeight: 600,
                marginBottom: '1.5rem',
                width: '100%',
                fontSize: '1rem'
              }}>
                <i className="fas fa-spinner fa-spin"></i>
                Generating comprehensive monthly report...
              </div>
            )}

            <div style={{
              overflowX: 'auto',
              borderRadius: '12px',
              border: `1px solid ${colors.borderColor}`,
              background: colors.white,
              marginBottom: '1.5rem',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
              width: '100%'
            }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                minWidth: '1000px'
              }}>
                <thead>
                  <tr>
                    {['STUDENT NAME', 'ID', 'PRESENT', 'ABSENT', 'LATE', 'TOTAL', 'ATTENDANCE %'].map(th =>
                      <th key={th} style={{
                        background: colors.primary,
                        color: colors.white,
                        fontWeight: 600,
                        padding: '1rem',
                        textAlign: 'left',
                        borderBottom: `2px solid ${colors.primary}`,
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        {th}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {monthlyReport && monthlyReport.students.map((student, index) => (
                    <tr key={student.id} style={{
                      borderBottom: `1px solid ${colors.borderColor}`,
                      background: index % 2 === 0 ? colors.white : colors.light,
                      transition: 'background 0.3s ease'
                    }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = `${colors.primary}08`;
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = index % 2 === 0 ? colors.white : colors.light;
                      }}
                    >
                      <td style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: colors.primary,
                            color: colors.white,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '1rem',
                            boxShadow: '0 2px 6px rgba(45, 93, 123, 0.3)'
                          }}>
                            {student.name.charAt(0)}
                          </div>
                          <div style={{
                            fontWeight: 600,
                            color: colors.dark,
                            fontSize: '0.9rem'
                          }}>
                            {student.name}
                          </div>
                        </div>
                      </td>
                      <td style={{
                        padding: '1rem',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        color: colors.muted
                      }}>
                        {student.studentId}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          color: colors.success,
                          fontWeight: 700,
                          fontSize: '1.1rem'
                        }}>
                          {student.present}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          color: colors.danger,
                          fontWeight: 700,
                          fontSize: '1.1rem'
                        }}>
                          {student.absent}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          color: colors.accent,
                          fontWeight: 700,
                          fontSize: '1.1rem'
                        }}>
                          {student.late}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          color: colors.primary,
                          fontWeight: 700,
                          fontSize: '1.1rem'
                        }}>
                          {student.totalDays}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{
                            flex: 1,
                            height: '8px',
                            background: colors.borderColor,
                            borderRadius: '4px',
                            overflow: 'hidden'
                          }}>
                            <div style={{
                              height: '100%',
                              background: student.attendancePercentage >= 90 ? colors.success : student.attendancePercentage >= 75 ? colors.accent : colors.danger,
                              borderRadius: '4px',
                              width: `${student.attendancePercentage}%`,
                              transition: 'width 0.5s ease'
                            }}></div>
                          </div>
                          <span style={{
                            fontWeight: 700,
                            minWidth: '50px',
                            textAlign: 'right',
                            color: student.attendancePercentage >= 90 ? colors.success : student.attendancePercentage >= 75 ? colors.accent : colors.danger,
                            fontSize: '0.9rem'
                          }}>
                            {student.attendancePercentage}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default MonthlyReportView;