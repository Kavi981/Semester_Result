
import React from 'react';
import { Student } from '../types';

interface HeaderProps {
    student: Student | null;
    onLogout: () => void;
    navigate: (view: 'dashboard' | 'arrears' | 'analytics') => void;
    currentView: string;
}

const Header: React.FC<HeaderProps> = ({ student, onLogout, navigate, currentView }) => {
    if (!student) return null;

    const NavButton: React.FC<{ view: 'dashboard' | 'arrears' | 'analytics', text: string }> = ({ view, text }) => (
         <button 
            onClick={() => navigate(view)}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${currentView === view ? 'bg-accent text-white' : 'text-blue-100 hover:bg-secondary'}`}>
            {text}
        </button>
    );

    return (
        <header className="bg-primary text-white shadow-md">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between py-4">
                    <div className="text-center md:text-left mb-4 md:mb-0">
                        <h1 className="text-2xl font-bold">{student.name}</h1>
                        <p className="text-sm text-blue-200">{student.registerNumber} | {student.department}</p>
                    </div>

                    <div className="flex items-center bg-black bg-opacity-20 p-3 rounded-lg mb-4 md:mb-0">
                        <span className="text-sm font-semibold mr-3">Overall CGPA</span>
                        <span className="text-3xl font-bold tracking-wider">{student.cgpa.toFixed(2)}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                       <NavButton view="dashboard" text="Dashboard" />
                       <NavButton view="arrears" text="Active Arrears" />
                       <NavButton view="analytics" text="Analytics" />
                       <button
                            onClick={onLogout}
                            className="px-4 py-2 text-sm font-medium bg-red-500 hover:bg-red-600 rounded-md transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
