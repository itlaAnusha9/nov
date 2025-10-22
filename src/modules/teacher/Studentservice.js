// Generate mock student data
const generateMockStudents = () => {
  const courses = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English'];
  const firstNames = ['John', 'Sarah', 'Michael', 'Emily', 'David', 'Lisa', 'Robert', 'Jennifer', 'William', 'Maria'];
  const lastNames = ['Smith', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Miller', 'Taylor', 'Anderson', 'Thomas', 'Martin'];
  
  return Array.from({ length: 15 }, (_, index) => ({
    id: index + 1,
    serialNo: index + 1,
    name: `${firstNames[index % firstNames.length]} ${lastNames[index % lastNames.length]}`,
    email: `student${index + 1}@novya.com`,
    phone: `+1 (555) ${String(index + 100).padStart(3, '0')}-${String(index + 1000).padStart(4, '0')}`,
    course: courses[index % courses.length],
    status: index % 8 !== 0 ? 'Active' : 'Inactive',
    enrollmentDate: new Date(2024, index % 12, (index % 28) + 1).toISOString().split('T')[0]
  }));
};

export const studentService = {
  getStudents: () => {
    try {
      const stored = localStorage.getItem('novya_students');
      if (stored) {
        return JSON.parse(stored);
      }
      const mockStudents = generateMockStudents();
      localStorage.setItem('novya_students', JSON.stringify(mockStudents));
      return mockStudents;
    } catch (error) {
      console.error('Error loading students:', error);
      return generateMockStudents();
    }
  },

  updateStudent: (id, updatedData) => {
    try {
      const students = studentService.getStudents();
      const index = students.findIndex(student => student.id === id);
      if (index !== -1) {
        students[index] = { ...students[index], ...updatedData };
        localStorage.setItem('novya_students', JSON.stringify(students));
      }
      return students;
    } catch (error) {
      console.error('Error updating student:', error);
      return studentService.getStudents();
    }
  },

  deleteStudent: (id) => {
    try {
      let students = studentService.getStudents();
      students = students.filter(student => student.id !== id);
      students = students.map((student, index) => ({
        ...student,
        serialNo: index + 1
      }));
      localStorage.setItem('novya_students', JSON.stringify(students));
      return students;
    } catch (error) {
      console.error('Error deleting student:', error);
      return studentService.getStudents();
    }
  }
};