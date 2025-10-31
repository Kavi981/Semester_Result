
import React from 'react';
import { Semester } from '../types';

interface ArrearsViewProps {
    semesters: Semester[];
}

const ArrearsView: React.FC<ArrearsViewProps> = ({ semesters }) => {
    const activeArrears = semesters.flatMap(sem =>
        sem.subjects
            .filter(sub => sub.grade === 'U' && !sub.clearedInSemester && sub.attemptNumber === 1)
            .map(sub => ({ ...sub, originalSemester: sem.semesterNumber }))
    );

    return (
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold text-neutral mb-6">Active Arrears</h2>
            {activeArrears.length === 0 ? (
                <div className="text-center py-10">
                    <p className="text-lg text-gray-500">🎉 No active arrears! Keep up the great work.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                            <tr>
                                <th scope="col" className="px-6 py-3">Original Sem</th>
                                <th scope="col" className="px-6 py-3">Course Code</th>
                                <th scope="col" className="px-6 py-3">Course Title</th>
                                <th scope="col" className="px-6 py-3 text-center">Credits</th>
                            </tr>
                        </thead>
                        <tbody>
                            {activeArrears.map((arrear, index) => (
                                <tr key={index} className="bg-white border-b hover:bg-red-50">
                                    <td className="px-6 py-4 font-bold text-red-600">{arrear.originalSemester}</td>
                                    <td className="px-6 py-4">{arrear.courseCode}</td>
                                    <td className="px-6 py-4 font-medium text-neutral">{arrear.courseTitle}</td>
                                    <td className="px-6 py-4 text-center">{arrear.credits}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ArrearsView;
