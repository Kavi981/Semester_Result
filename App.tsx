
import React, { useState } from 'react';
import { useStudentData } from './hooks/useStudentData';
import { Semester } from './types';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import SemesterDetail from './components/SemesterDetail';
import ArrearsView from './components/ArrearsView';
import Analytics from './components/Analytics';
import Header from './components/Header';

type View = 'dashboard' | 'semester' | 'arrears' | 'analytics';

const App: React.FC = () => {
    const { studentData, loading, error, fetchStudentData, resetStudentData } = useStudentData();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [currentView, setCurrentView] = useState<View>('dashboard');
    const [selectedSemester, setSelectedSemester] = useState<Semester | null>(null);

    const handleLogin = async (studentId: string) => {
        await fetchStudentData(studentId);
        // We check for studentData in the render logic to handle errors
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        resetStudentData();
        setCurrentView('dashboard');
        setSelectedSemester(null);
    };

    const handleViewSemester = (semester: Semester) => {
        setSelectedSemester(semester);
        setCurrentView('semester');
    };

    const navigate = (view: View) => {
        setCurrentView(view);
        setSelectedSemester(null);
    };

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex flex-col justify-center items-center h-64 text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
                    <p className="text-xl text-neutral mt-4">Fetching your records...</p>
                </div>
            );
        }
        if (error) {
             return (
                <div className="flex justify-center items-center h-64">
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative text-center" role="alert">
                        <strong className="font-bold">Error!</strong>
                        <span className="block sm:inline ml-2">{error}</span>
                        <p className="text-sm mt-2">Please check the register number and try again.</p>
                    </div>
                </div>
            );
        }
        if (!studentData) {
            // This can happen if login is successful but there's no data, or after an error.
            // The error message is shown above, so we can just show nothing or a generic message.
            return <div className="text-center p-8 text-gray-500">Please log in to view your data.</div>;
        }

        switch (currentView) {
            case 'semester':
                return selectedSemester && <SemesterDetail semester={selectedSemester} onBack={() => setCurrentView('dashboard')} />;
            case 'arrears':
                return <ArrearsView semesters={studentData.semesters} />;
            case 'analytics':
                 return <Analytics semesters={studentData.semesters} />;
            case 'dashboard':
            default:
                return <Dashboard student={studentData} onViewSemester={handleViewSemester} />;
        }
    };
    
    if (!isAuthenticated) {
        return <LoginScreen onLogin={handleLogin} />;
    }

    return (
        <div className="min-h-screen bg-base-100 text-neutral font-sans">
            <Header student={studentData} onLogout={handleLogout} navigate={navigate} currentView={currentView} />
            <main className="p-4 md:p-8">
                {renderContent()}
            </main>
        </div>
    );
};

export default App;
