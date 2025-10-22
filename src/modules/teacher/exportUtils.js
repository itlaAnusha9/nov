export const exportToExcel = (students, filename = 'novya_students') => {
  try {
    const headers = ['Serial No', 'Name', 'Email', 'Phone Number', 'Course', 'Status', 'Enrollment Date'];
    
    const csvContent = [
      headers.join(','),
      ...students.map(student => [
        student.serialNo,
        `"${student.name.replace(/"/g, '""')}"`,
        student.email,
        `"${student.phone}"`,
        `"${student.course.replace(/"/g, '""')}"`,
        student.status,
        student.enrollmentDate
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    return false;
  }
};