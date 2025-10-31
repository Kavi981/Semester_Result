
import { Student } from '../types';

// NOTE: In a real application, this data would reside in a MySQL database
// and be served by a backend API. This object simulates the data
// that the API would return for a specific student.

export const mockStudentData: Student = {
    name: 'Kaviyarasu S',
    registerNumber: '73772214150',
    department: 'Computer Science & Engineering',
    cgpa: 8.25,
    semesters: [
        {
            semesterNumber: 1,
            subjects: [
                { sNo: 1, courseCode: 'CS101', courseTitle: 'Intro to Programming', credits: 4, grade: 'A+', gradePoint: 9, attemptNumber: 1, clearedInSemester: null },
                { sNo: 2, courseCode: 'MA101', courseTitle: 'Calculus I', credits: 4, grade: 'O', gradePoint: 10, attemptNumber: 1, clearedInSemester: null },
                { sNo: 3, courseCode: 'PH101', courseTitle: 'Physics', credits: 3, grade: 'A', gradePoint: 8, attemptNumber: 1, clearedInSemester: null },
                { sNo: 4, courseCode: 'EN101', courseTitle: 'English Communication', credits: 2, grade: 'A+', gradePoint: 9, attemptNumber: 1, clearedInSemester: null },
            ],
            sgpa: 9.0,
            totalCredits: 13,
            arrearsCount: 0,
        },
        {
            semesterNumber: 2,
            subjects: [
                { sNo: 1, courseCode: 'CS201', courseTitle: 'Data Structures', credits: 4, grade: 'O', gradePoint: 10, attemptNumber: 1, clearedInSemester: null },
                { sNo: 2, courseCode: 'MA201', courseTitle: 'Calculus II', credits: 4, grade: 'U', gradePoint: 0, attemptNumber: 1, clearedInSemester: null },
                { sNo: 3, courseCode: 'EC201', courseTitle: 'Digital Electronics', credits: 3, grade: 'A+', gradePoint: 9, attemptNumber: 1, clearedInSemester: null },
                { sNo: 4, courseCode: 'CS202', courseTitle: 'OOPs with Java', credits: 3, grade: 'A', gradePoint: 8, attemptNumber: 1, clearedInSemester: null },
            ],
            sgpa: 6.5,
            totalCredits: 14,
            arrearsCount: 1,
        },
        {
            semesterNumber: 3,
            subjects: [
                { sNo: 1, courseCode: 'CS301', courseTitle: 'Algorithms', credits: 4, grade: 'A', gradePoint: 8, attemptNumber: 1, clearedInSemester: null },
                { sNo: 2, courseCode: 'CS302', courseTitle: 'Database Systems', credits: 4, grade: 'A+', gradePoint: 9, attemptNumber: 1, clearedInSemester: null },
                { sNo: 3, courseCode: 'CS303', courseTitle: 'Computer Networks', credits: 3, grade: 'B+', gradePoint: 7, attemptNumber: 1, clearedInSemester: null },
                 { sNo: 4, courseCode: 'MA201', courseTitle: 'Calculus II (Re-attempt)', credits: 0, grade: 'A', gradePoint: 8, attemptNumber: 2, clearedInSemester: 3 },
            ],
            sgpa: 8.22,
            totalCredits: 11,
            arrearsCount: 0,
        },
         {
            semesterNumber: 4,
            subjects: [
                { sNo: 1, courseCode: 'CS401', courseTitle: 'Operating Systems', credits: 4, grade: 'O', gradePoint: 10, attemptNumber: 1, clearedInSemester: null },
                { sNo: 2, courseCode: 'CS402', courseTitle: 'Software Engineering', credits: 3, grade: 'A+', gradePoint: 9, attemptNumber: 1, clearedInSemester: null },
                { sNo: 3, courseCode: 'CS403', courseTitle: 'Web Development', credits: 3, grade: 'U', gradePoint: 0, attemptNumber: 1, clearedInSemester: null },
            ],
            sgpa: 6.7,
            totalCredits: 10,
            arrearsCount: 1,
        }
    ]
};
