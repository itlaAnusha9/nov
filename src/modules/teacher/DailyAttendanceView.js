import React, { useState, useEffect } from 'react';

const colors = {
  primary: '#2D5D7B', success: '#3CB371', danger: '#DC3545', accent: '#A62D69', 
  light: '#F4F8FB', white: '#FFFFFF', dark: '#222831', muted: '#B0BEC5', 
  borderColor: 'rgba(0, 0, 0, 0.1)', shadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
  primaryLight: 'rgba(45, 93, 123, 0.1)'
};

const DailyAttendanceView = ({ currentTime }) => {
  const [students, setStudents] = useState([]);
  const [attendanceHistory, setAttendanceHistory] = useState({});
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isLoading, setIsLoading] = useState(false);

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
    const today = new Date().toISOString().split('T')[0];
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
    setStudents(sampleHistory[today] || initialStudents.map(s => ({...s, status: 'absent', checkInTime: null})));
  }, []);

  const loadAttendanceForDate = (date) => {
    setIsLoading(true);
    setTimeout(() => {
      if (attendanceHistory[date]) {
        setStudents(attendanceHistory[date]);
      } else {
        const newAttendance = initialStudents.map(student => ({ ...student, status: 'absent', checkInTime: null }));
        setStudents(newAttendance);
        setAttendanceHistory(prev => ({ ...prev, [date]: newAttendance }));
      }
      setIsLoading(false);
    }, 500);
  };

  const updateStudentStatus = (id, newStatus) => {
    const updatedStudents = students.map(student => 
      student.id === id ? { ...student, status: newStatus, checkInTime: new Date() } : student
    );
    setStudents(updatedStudents);
    setAttendanceHistory(prev => ({ ...prev, [selectedDate]: updatedStudents }));
  };

  const exportAttendance = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Student Name,Student ID,Phone,Email,Status,Check-in Time\n"
      + students.map(student => 
          `"${student.name}","${student.studentId}","${student.phone}","${student.email}","${student.status}","${formatTime(student.checkInTime)}"`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `student_attendance_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatTime = (date) => !date ? '--:--:--' : date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  const formatDisplayDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const formatLongDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const stats = { present: students.filter(s => s.status === 'present').length, absent: students.filter(s => s.status === 'absent').length, late: students.filter(s => s.status === 'late').length, total: students.length };
  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  const StatusBadge = ({ status }) => {
    const config = { present: { label: 'PRESENT', color: colors.success, bg: 'rgba(60, 179, 113, 0.15)' }, absent: { label: 'ABSENT', color: colors.danger, bg: 'rgba(220, 53, 69, 0.15)' }, late: { label: 'LATE', color: colors.accent, bg: 'rgba(166, 45, 105, 0.15)' } };
    const { label, color, bg } = config[status] || config.absent;
    return <span style={{padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, background: bg, color, border: `1px solid ${color}`, display: 'inline-flex', alignItems: 'center', gap: '0.4rem', minWidth: '90px', justifyContent: 'center'}}>{label}</span>;
  };

  return (
    <section style={{background: colors.white, borderRadius: '16px', padding: '2rem', boxShadow: colors.shadow}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: `2px solid ${colors.primary}20`}}>
        <h2 style={{color: colors.primary, fontSize: '1.75rem', fontWeight: 700}}>Daily Student Attendance</h2>
        <div style={{display: 'flex', alignItems: 'center', gap: '1.5rem'}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'}}>
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => { setSelectedDate(e.target.value); loadAttendanceForDate(e.target.value); }}
              style={{
                padding: '0.75rem 1rem', 
                border: `1px solid ${colors.borderColor}`, 
                borderRadius: '8px', 
                fontSize: '1rem', 
                background: colors.white, 
                color: colors.dark, 
                minWidth: '200px',
                fontWeight: '600'
              }}
            />
            <span style={{fontSize: '0.9rem', color: colors.muted, display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              {formatLongDate(selectedDate)}
              {isToday && (
                <span style={{
                  background: colors.success, 
                  color: colors.white, 
                  padding: '0.3rem 0.6rem', 
                  borderRadius: '12px', 
                  fontSize: '0.75rem', 
                  fontWeight: 600
                }}>
                  Today
                </span>
              )}
            </span>
          </div>
          <button 
            onClick={exportAttendance}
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
              boxShadow: colors.shadow
            }}
          >
            <i className="fas fa-file-export"></i>
            Export Attendance
          </button>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem'}}>
        {['total', 'present', 'absent', 'late'].map((type, idx) => (
          <div key={type} style={{display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', background: colors.white, borderRadius: '12px', borderLeft: `5px solid ${[colors.primary, colors.success, colors.danger, colors.accent][idx]}`, boxShadow: colors.shadow}}>
            <div style={{width: '60px', height: '60px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', background: `${[colors.primary, colors.success, colors.danger, colors.accent][idx]}20`, color: [colors.primary, colors.success, colors.danger, colors.accent][idx]}}>
              <i className={`fas fa-${['users', 'check-circle', 'times-circle', 'clock'][idx]}`}></i>
            </div>
            <div>
              <div style={{fontSize: '2.5rem', fontWeight: 800, color: colors.dark, lineHeight: 1}}>{stats[type]}</div>
              <div style={{color: colors.muted, fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase'}}>
                {type.toUpperCase()} {type !== 'total' ? '' : 'STUDENTS'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {isLoading && (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', padding: '2rem', background: colors.primaryLight, borderRadius: '8px', color: colors.primary, fontWeight: 600, marginBottom: '1rem'}}>
          <i className="fas fa-spinner fa-spin"></i>
          Loading student attendance...
        </div>
      )}

      <div style={{overflowX: 'auto', borderRadius: '12px', border: `1px solid ${colors.borderColor}`, background: colors.white, marginBottom: '2rem', boxShadow: colors.shadow}}>
        <table style={{width: '100%', borderCollapse: 'collapse', minWidth: '900px'}}>
          <thead>
            <tr>
              <th style={{background: colors.primary, color: colors.white, fontWeight: 600, padding: '1.25rem', textAlign: 'left', borderBottom: `2px solid ${colors.primary}`, fontSize: '0.9rem', textTransform: 'uppercase'}}>STUDENT NAME</th>
              <th style={{background: colors.primary, color: colors.white, fontWeight: 600, padding: '1.25rem', textAlign: 'left', borderBottom: `2px solid ${colors.primary}`, fontSize: '0.9rem', textTransform: 'uppercase'}}>CONTACT INFORMATION</th>
              <th style={{background: colors.primary, color: colors.white, fontWeight: 600, padding: '1.25rem', textAlign: 'left', borderBottom: `2px solid ${colors.primary}`, fontSize: '0.9rem', textTransform: 'uppercase'}}>ATTENDANCE STATUS</th>
              <th style={{background: colors.primary, color: colors.white, fontWeight: 600, padding: '1.25rem', textAlign: 'left', borderBottom: `2px solid ${colors.primary}`, fontSize: '0.9rem', textTransform: 'uppercase'}}>CHECK-IN TIME</th>
              <th style={{background: colors.primary, color: colors.white, fontWeight: 600, padding: '1.25rem', textAlign: 'left', borderBottom: `2px solid ${colors.primary}`, fontSize: '0.9rem', textTransform: 'uppercase'}}>UPDATE STATUS</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id} style={{borderBottom: `1px solid ${colors.borderColor}`}}>
                <td style={{padding: '1.25rem'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                    <div style={{width: '45px', height: '45px', borderRadius: '50%', background: colors.primary, color: colors.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem'}}>
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{fontWeight: 600, color: colors.dark, fontSize: '1rem'}}>{student.name}</div>
                      <div style={{fontSize: '0.8rem', color: colors.muted, marginTop: '0.25rem'}}>STU ID: {student.studentId}</div>
                    </div>
                  </div>
                </td>
                <td style={{padding: '1.25rem', fontSize: '0.9rem'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem'}}>
                    <i className="fas fa-phone" style={{color: colors.primary, width: '16px'}}></i>
                    {student.phone}
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                    <i className="fas fa-envelope" style={{color: colors.primary, width: '16px'}}></i>
                    {student.email}
                  </div>
                </td>
                <td style={{padding: '1.25rem'}}>
                  <StatusBadge status={student.status} />
                </td>
                <td style={{padding: '1.25rem', fontSize: '0.85rem'}}>
                  {student.checkInTime ? (
                    <>
                      <div style={{fontFamily: 'Courier New, monospace', fontWeight: 600, color: colors.dark}}>
                        {formatTime(student.checkInTime)}
                      </div>
                      <div style={{color: colors.muted, marginTop: '0.25rem', fontSize: '0.8rem'}}>
                        {formatDisplayDate(student.checkInTime)}
                      </div>
                    </>
                  ) : (
                    <span style={{color: colors.muted, fontStyle: 'italic', fontSize: '0.8rem'}}>Not Checked In</span>
                  )}
                </td>
                <td style={{padding: '1.25rem'}}>
                  <div style={{display: 'flex', gap: '0.5rem', marginBottom: '0.5rem'}}>
                    {['present', 'late', 'absent'].map(status => (
                      <button 
                        key={status}
                        onClick={() => updateStudentStatus(student.id, status)}
                        disabled={!isToday}
                        style={{
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '0.4rem', 
                          padding: '0.5rem 0.75rem', 
                          border: `1px solid ${colors[status === 'present' ? 'success' : status === 'late' ? 'accent' : 'danger']}`, 
                          borderRadius: '6px', 
                          background: student.status === status ? colors[status === 'present' ? 'success' : status === 'late' ? 'accent' : 'danger'] : colors.white, 
                          color: student.status === status ? colors.white : colors[status === 'present' ? 'success' : status === 'late' ? 'accent' : 'danger'], 
                          cursor: isToday ? 'pointer' : 'not-allowed', 
                          opacity: isToday ? 1 : 0.5, 
                          flex: 1, 
                          justifyContent: 'center', 
                          textTransform: 'uppercase', 
                          fontSize: '0.8rem', 
                          fontWeight: 600
                        }}
                      >
                        <i className={`fas fa-${status === 'present' ? 'check' : status === 'late' ? 'clock' : 'times'}`}></i>
                        {status.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  {!isToday && (
                    <div style={{fontSize: '0.7rem', color: colors.muted, textAlign: 'center', fontStyle: 'italic'}}>
                      View Only - Past Date
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{marginTop: '1rem'}}>
        <div style={{background: colors.primaryLight, padding: '1.5rem', borderRadius: '8px', borderLeft: `4px solid ${colors.primary}`}}>
          <h4 style={{color: colors.primary, marginBottom: '1rem', fontWeight: 600, fontSize: '1.1rem'}}>
            Daily Summary for {formatLongDate(selectedDate)}
          </h4>
          <div style={{display: 'flex', gap: '1.5rem', marginBottom: '1rem', flexWrap: 'wrap'}}>
            <span style={{background: colors.white, padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 600, color: colors.primary}}>Present: {stats.present}</span>
            <span style={{background: colors.white, padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 600, color: colors.primary}}>Absent: {stats.absent}</span>
            <span style={{background: colors.white, padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 600, color: colors.primary}}>Late: {stats.late}</span>
            <span style={{background: colors.white, padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 600, color: colors.primary}}>Total Students: {stats.total}</span>
          </div>
          <div style={{fontSize: '1.1rem', fontWeight: 700, color: colors.primary}}>
            Daily Attendance Rate: {Math.round((stats.present + stats.late) / stats.total * 100)}%
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyAttendanceView;