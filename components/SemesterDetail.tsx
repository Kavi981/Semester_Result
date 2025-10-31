
import React from 'react';
import { Semester } from '../types';
import { getGradeColor } from '../utils/gradeUtils';

interface SemesterDetailProps {
    semester: Semester;
    onBack: () => void;
}

const SemesterDetail: React.FC<SemesterDetailProps> = ({ semester, onBack }) => {
    return (
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <button onClick={onBack} className="text-accent hover:underline mb-2">&larr; Back to Dashboard</button>
                    <h2 className="text-3xl font-bold text-neutral">Semester {semester.semesterNumber} Results</h2>
                </div>
                 <div className="text-right">
                    <p className="text-gray-500">SGPA</p>
                    <p className="text-3xl font-bold text-primary">{semester.sgpa.toFixed(2)}</p>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                        <tr>
                            <th scope="col" className="px-6 py-3">S.No</th>
                            <th scope="col" className="px-6 py-3">Course Code</th>
                            <th scope="col" className="px-6 py-3">Course Title</th>
                            <th scope="col" className="px-6 py-3 text-center">Credits</th>
                            <th scope="col" className="px-6 py-3 text-center">Grade</th>
                            <th scope="col" className="px-6 py-3 text-center">Cleared In Sem</th>
                        </tr>
                    </thead>
                    <tbody>
                        {semester.subjects.filter(s => s.attemptNumber === 1).map((subject, index) => (
                            <tr key={index} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{subject.sNo}</td>
                                <td className="px-6 py-4">{subject.courseCode}</td>
                                <td className="px-6 py-4 font-medium text-neutral">{subject.courseTitle}</td>
                                <td className="px-6 py-4 text-center">{subject.credits}</td>
                                <td className={`px-6 py-4 text-center font-bold ${getGradeColor(subject.grade)}`}>
                                    <div className="flex items-center justify-center">
                                        {subject.grade}
                                        {subject.grade === 'U' && !subject.clearedInSemester && <span className="ml-2 text-yellow-500" title="Arrear">⚠️</span>}
                                        {subject.clearedInSemester && <span className="ml-2 text-green-500" title={`Cleared in Sem ${subject.clearedInSemester}`}>✅</span>}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-center">{subject.clearedInSemester || '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SemesterDetail;
