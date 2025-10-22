import React from 'react';

const ExportModal = ({ showExportConfirm, setShowExportConfirm, filteredStudents }) => {
  const confirmExport = () => {
    const headers = ['SL.No', 'Name', 'Email', 'Quiz Status', 'Quiz Score', 'Quiz Time', 'Mock Test Status', 'Mock Test Score', 'Mock Test Time'];
    
    const csvContent = [
      headers.join(','),
      ...filteredStudents.map((student, index) => [
        index + 1,
        `"${student.name}"`,
        `"${student.email}"`,
        student.quiz.status,
        student.quiz.status === 'complete' ? `${student.quiz.score}/${student.quiz.total}` : 'N/A',
        student.quiz.timeSpent || 'N/A',
        student.mocktest.status,
        student.mocktest.status === 'complete' ? `${student.mocktest.score}/${student.mocktest.total}` : 'N/A',
        student.mocktest.timeSpent || 'N/A'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `student-results-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setShowExportConfirm(false);
  };

  const cancelExport = () => {
    setShowExportConfirm(false);
  };

  if (!showExportConfirm) return null;

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10000,
    backdropFilter: 'blur(5px)'
  };

  const modalStyle = {
    background: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    width: '450px',
    maxWidth: '90vw',
    overflow: 'hidden',
    fontFamily: 'Inter, sans-serif'
  };

  const headerStyle = {
    background: '#2D5D7B',
    color: '#ffffff',
    padding: '25px',
    textAlign: 'center'
  };

  const contentStyle = {
    padding: '30px',
    textAlign: 'center'
  };

  const actionsStyle = {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center'
  };

  const confirmBtnStyle = {
    padding: '14px 28px',
    background: '#10b981',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    minWidth: '100px',
    fontFamily: 'Inter, sans-serif'
  };

  const cancelBtnStyle = {
    padding: '14px 28px',
    background: '#6b7280',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    minWidth: '100px',
    fontFamily: 'Inter, sans-serif'
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '600' }}>
            Export Student Results
          </h3>
        </div>
        <div style={contentStyle}>
          <p style={{ 
            color: '#374151', 
            marginBottom: '30px', 
            fontSize: '1.1rem', 
            lineHeight: '1.6',
            fontFamily: 'Inter, sans-serif'
          }}>
            Are you sure you want to export {filteredStudents.length} student records to CSV?
          </p>
          <div style={actionsStyle}>
            <button style={confirmBtnStyle} onClick={confirmExport}>
              Export
            </button>
            <button style={cancelBtnStyle} onClick={cancelExport}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;