
import { Grade } from '../types';

export const getGradePoint = (grade: Grade): number => {
    switch (grade) {
        case 'O': return 10;
        case 'A+': return 9;
        case 'A': return 8;
        case 'B+': return 7;
        case 'B': return 6;
        case 'U': return 0;
        default: return 0;
    }
};

export const getGradeColor = (grade: Grade): string => {
    switch (grade) {
        case 'O': return 'text-green-500 font-bold';
        case 'A+': return 'text-green-600';
        case 'A': return 'text-blue-600';
        case 'B+': return 'text-yellow-600';
        case 'B': return 'text-orange-600';
        case 'U': return 'text-red-600 font-bold';
        default: return 'text-gray-500';
    }
};
