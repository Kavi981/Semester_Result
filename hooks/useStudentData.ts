
import { useState, useCallback } from 'react';
import { Student } from '../types';
import { mockStudentData } from '../data/mockData';
import { getGradePoint } from '../utils/gradeUtils';
import { calculateSgpa, calculateCgpa } from '../utils/gpaCalculations';

// This function processes the raw data as if the backend has done it.
const processStudentData = (data: Student): Student => {
    const processedData = JSON.parse(JSON.stringify(data));

    // Simulate backend logic for handling cleared arrears
    const arrearsCleared = processedData.semesters
        .flatMap((s: any) => s.subjects)
        .filter((sub: any) => sub.clearedInSemester !== null && sub.attemptNumber > 1);

    arrearsCleared.forEach((clearedSub: any) => {
        const originalSem = processedData.semesters.find((s: any) => s.subjects.some((sub: any) => sub.courseCode === clearedSub.courseCode && sub.attemptNumber === 1));
        if (originalSem) {
            const originalSub = originalSem.subjects.find((sub: any) => sub.courseCode === clearedSub.courseCode && sub.attemptNumber === 1);
            if (originalSub && originalSub.grade === 'U') {
                originalSub.grade = clearedSub.grade;
                originalSub.gradePoint = getGradePoint(clearedSub.grade);
                originalSub.clearedInSemester = clearedSub.clearedInSemester;
            }
        }
    });

    // Recalculate SGPA and other stats for all semesters
    const finalSemesters = processedData.semesters.map((sem: any) => {
        const regularSubjects = sem.subjects.filter((s: any) => s.attemptNumber === 1);
        const sgpa = calculateSgpa(regularSubjects);
        const arrearsCount = regularSubjects.filter((sub: any) => sub.grade === 'U' && !sub.clearedInSemester).length;
        const totalCredits = regularSubjects.reduce((acc: number, sub: any) => acc + sub.credits, 0);
        return { ...sem, sgpa, arrearsCount, totalCredits };
    });

    const cgpa = calculateCgpa(finalSemesters);

    return { ...processedData, semesters: finalSemesters, cgpa };
};

// This object simulates a backend API client
const apiClient = {
    getStudentByRegisterNumber: async (registerNumber: string): Promise<Student> => {
        console.log(`Simulating API call for register number: ${registerNumber}`);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (registerNumber.toUpperCase() === mockStudentData.registerNumber.toUpperCase()) {
            // In a real app, the backend would do all the processing.
            // Here, we process it on the client to simulate the final API response.
            return processStudentData(mockStudentData);
        } else {
            throw new Error("Student with the provided Register Number not found.");
        }
    }
};

export const useStudentData = () => {
    const [studentData, setStudentData] = useState<Student | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchStudentData = useCallback(async (registerNumber: string) => {
        // Default to the mock student's register number if empty
        const finalRegisterNumber = registerNumber || '73772214150';
        
        setLoading(true);
        setError(null);
        setStudentData(null);
        try {
            const data = await apiClient.getStudentByRegisterNumber(finalRegisterNumber);
            setStudentData(data);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setLoading(false);
        }
    }, []);

    const resetStudentData = useCallback(() => {
        setStudentData(null);
        setError(null);
    }, []);

    return { studentData, loading, error, fetchStudentData, resetStudentData };
};
