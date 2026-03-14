import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User as UserIcon, Search } from 'lucide-react';
import NotificationCenter from './NotificationCenter';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    // Simple auth check (in a real app, use Context)
    const user = JSON.parse(localStorage.getItem('user'));

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="bg-primary shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center">
                            <span className="text-2xl font-bold text-black hover:text-accent transition-colors">
                                Campus Connect
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className="text-black hover:text-accent font-medium transition-colors">
                            Home
                        </Link>

                        <Link to="/clubs" className="text-black hover:text-accent font-medium transition-colors">
                            Clubs
                        </Link>
                        <Link to="/events" className="text-black hover:text-accent font-medium transition-colors">
                            Events
                        </Link>
                        <Link to="/gallery" className="text-black hover:text-accent font-medium transition-colors">
                            Gallery
                        </Link>
                        <Link to="/calendar" className="text-black hover:text-accent font-medium transition-colors">
                            Calendar
                        </Link>
                        <Link to="/placements" className="text-black hover:text-accent font-medium transition-colors">
                            Placements
                        </Link>
                        <Link to="/community" className="text-black hover:text-accent font-medium transition-colors">
                            Community
                        </Link>

                        <button
                            onClick={() => window.dispatchEvent(new Event('open-search'))}
                            className="p-2 text-black hover:text-secondary hover:bg-gray-100 rounded-full transition-all"
                            title="Search (Cmd+K)"
                        >
                            <Search size={20} />
                        </button>

                        {user ? (
                            <div className="flex items-center gap-6">
                                <NotificationCenter />
                                <div className="hidden md:flex items-center gap-4 pl-4 border-l-2 border-gray-200">
                                    <div className="flex flex-col items-end mr-2">
                                        <span className="text-xs text-black font-semibold uppercase tracking-wide">Hello,</span>
                                        <span className="text-sm font-black text-black leading-none">{user.name}</span>
                                    </div>
                                    <Link
                                        to="/profile"
                                        className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 text-black rounded-full transition-all shadow-sm group"
                                        title="Profile"
                                    >
                                        <UserIcon size={20} className="text-black" />
                                    </Link>
                                    <button
                                        onClick={logout}
                                        className="flex items-center justify-center px-5 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-all font-bold text-sm shadow-md"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="text-black hover:text-accent font-bold transition-colors">
                                    Login
                                </Link>
                                <Link to="/signup" className="bg-black hover:bg-gray-800 text-white px-5 py-2.5 rounded-full font-bold transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 hover:text-accent focus:outline-none">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-primary shadow-xl absolute w-full left-0 z-40 pb-4 animate-fade-in-down border-t border-gray-200">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
                        <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Home</Link>
                        <Link to="/clubs" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Clubs</Link>
                        <Link to="/events" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Events</Link>
                        <Link to="/gallery" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Gallery</Link>
                        <Link to="/calendar" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Calendar</Link>
                        <Link to="/placements" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Placements</Link>
                        <Link to="/community" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-accent font-medium">Community</Link>
                        <div className="border-t border-gray-200 w-full my-2"></div>

                        {!user && (
                            <div className="flex flex-col w-full px-4 mt-2 space-y-2">
                                <Link to="/login" onClick={() => setIsOpen(false)} className="w-full text-center py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-white/50">
                                    Login
                                </Link>
                                <Link to="/signup" onClick={() => setIsOpen(false)} className="w-full text-center py-2 bg-secondary text-white rounded-lg hover:bg-accent shadow-sm">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
