
import React from 'react';
import { Student, Semester } from '../types';

interface DashboardProps {
    student: Student;
    onViewSemester: (semester: Semester) => void;
}

const SemesterCard: React.FC<{ semester: Semester, onViewDetails: () => void }> = ({ semester, onViewDetails }) => {
    const statusText = semester.arrearsCount > 0 ? `${semester.arrearsCount} Pending Arrears` : 'All Cleared';
    const statusColor = semester.arrearsCount > 0 ? 'bg-warning text-yellow-800' : 'bg-success text-green-800';

    return (
        <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-neutral">Semester {semester.semesterNumber}</h3>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor}`}>{statusText}</span>
                </div>
                <div className="mt-4 text-center">
                    <p className="text-gray-500 text-sm">SGPA</p>
                    <p className="text-5xl font-bold text-primary">{semester.sgpa.toFixed(2)}</p>
                </div>
            </div>
            <button
                onClick={onViewDetails}
                className="mt-6 w-full bg-accent text-white font-semibold py-2 rounded-lg hover:bg-secondary transition-colors duration-300"
            >
                View Details
            </button>
        </div>
    );
};


const Dashboard: React.FC<DashboardProps> = ({ student, onViewSemester }) => {
    return (
        <div>
            <h2 className="text-2xl font-bold text-neutral mb-6">Your Academic Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {student.semesters.map(semester => (
                    <SemesterCard
                        key={semester.semesterNumber}
                        semester={semester}
                        onViewDetails={() => onViewSemester(semester)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
