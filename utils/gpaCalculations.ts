
import { Semester, SubjectResult } from '../types';

export const calculateSgpa = (subjects: SubjectResult[]): number => {
    let totalCreditPoints = 0;
    let totalCredits = 0;

    subjects.forEach(subject => {
        totalCreditPoints += subject.credits * subject.gradePoint;
        totalCredits += subject.credits;
    });

    if (totalCredits === 0) return 0;
    return parseFloat((totalCreditPoints / totalCredits).toFixed(2));
};

export const calculateCgpa = (semesters: Semester[]): number => {
    let totalSgpaCreditPoints = 0;
    let totalCredits = 0;

    semesters.forEach(semester => {
        if (semester.sgpa > 0) { // Only include semesters that have been completed
            totalSgpaCreditPoints += semester.sgpa * semester.totalCredits;
            totalCredits += semester.totalCredits;
        }
    });
    
    if (totalCredits === 0) return 0;
    return parseFloat((totalSgpaCreditPoints / totalCredits).toFixed(2));
};
