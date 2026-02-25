import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
    const { logout, user } = useAuth();
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'border-b-2 border-white text-white' : 'text-blue-100 hover:text-white';
    };

    return (
        <div className="flex flex-col h-screen bg-gray-50">
            {/* Top Navigation */}
            <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center gap-8">
                            <div className="flex-shrink-0 flex items-center gap-2">
                                {/* Simple Icon Placeholder */}
                                <div className="bg-blue-500 p-2 rounded-lg">
                                    <span className="font-bold text-xl">M</span>
                                </div>
                                <h1 className="text-xl font-bold tracking-wide">MedCred</h1>
                            </div>
                            <nav className="hidden md:flex space-x-8">
                                <Link to="/" className={`px-1 py-4 text-sm font-medium transition-colors ${isActive('/')}`}>
                                    Dashboard
                                </Link>
                                <Link to="/processes" className={`px-1 py-4 text-sm font-medium transition-colors ${isActive('/processes')}`}>
                                    Processos
                                </Link>
                            </nav>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold">
                                    {user?.name?.charAt(0).toUpperCase() || 'A'}
                                </div>
                                <span className="text-sm font-medium hidden sm:block">{user?.name || 'User'}</span>
                            </div>
                            <button
                                onClick={logout}
                                className="text-xs bg-blue-800 hover:bg-blue-700 px-3 py-1 rounded border border-blue-600 transition-colors"
                            >
                                Sair
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
