
export type Grade = 'O' | 'A+' | 'A' | 'B+' | 'B' | 'U';

export interface SubjectResult {
    sNo: number;
    courseCode: string;
    courseTitle: string;
    credits: number;
    grade: Grade;
    gradePoint: number;
    attemptNumber: number;
    clearedInSemester: number | null;
}

export interface Semester {
    semesterNumber: number;
    subjects: SubjectResult[];
    sgpa: number;
    totalCredits: number;
    arrearsCount: number;
}

export interface Student {
    name: string;
    registerNumber: string;
    department: string;
    cgpa: number;
    semesters: Semester[];
}
