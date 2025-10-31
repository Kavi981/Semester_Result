
import React from 'react';
import { Semester, Grade } from '../types';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

interface AnalyticsProps {
    semesters: Semester[];
}

const COLORS = {
    'O': '#22c55e',
    'A+': '#84cc16',
    'A': '#3b82f6',
    'B+': '#f59e0b',
    'B': '#f97316',
    'U': '#ef4444',
};

const Analytics: React.FC<AnalyticsProps> = ({ semesters }) => {
    const allSubjects = semesters.flatMap(sem => sem.subjects.filter(sub => sub.attemptNumber === 1));

    const gradeDistribution = allSubjects.reduce((acc, subject) => {
        acc[subject.grade] = (acc[subject.grade] || 0) + 1;
        return acc;
    }, {} as Record<Grade, number>);

    const pieData = Object.entries(gradeDistribution).map(([name, value]) => ({ name, value }));
    const sgpaData = semesters.map(sem => ({
        name: `Sem ${sem.semesterNumber}`,
        sgpa: sem.sgpa,
    }));

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-xl">
                <h2 className="text-2xl font-bold text-neutral mb-4">Analytics Dashboard</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
                    <div>
                        <h3 className="text-lg font-semibold text-center mb-4">Overall Grade Distribution</h3>
                         <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} label>
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[entry.name as Grade]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-center mb-4">Semester Performance</h3>
                        <ResponsiveContainer width="100%" height={300}>
                             <BarChart data={sgpaData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis domain={[0, 10]} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="sgpa" fill="#8884d8">
                                    {sgpaData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.sgpa > 8.5 ? '#22c55e' : entry.sgpa > 7 ? '#3b82f6' : '#f59e0b'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
