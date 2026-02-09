import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, LogOut, Settings, ChevronDown } from "lucide-react";

const Navbar = ({ onExpandChange }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    useEffect(() => {
        // Get user from local storage or context
        const storedUser = localStorage.getItem('user'); // Assuming user object is stored or fetch from API
        // For now decoding token or using stored name if available, fallback to 'User'
        // A better way is to fetch /auth/me, but for MVP:
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                setUser({ name: 'User' });
            }
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top px-4 py-2 shadow-sm" style={{ zIndex: 900 }}>
            <div className="container-fluid">
                {/* Left side spacer or Breadcrumbs can go here */}
                <div className="d-flex align-items-center">
                    {/* Toggle button for mobile sidebar could go here if needed */}
                </div>

                <div className="d-flex align-items-center ms-auto gap-3">
                    <div className="dropdown">
                        <button
                            className="btn btn-light bg-transparent border-0 d-flex align-items-center gap-2 p-1 pe-3 rounded-pill hover-bg-light"
                            type="button"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            style={{ transition: 'all 0.2s' }}
                        >
                            <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
                                <User size={18} />
                            </div>
                            <div className="d-none d-md-block text-start">
                                <div className="fw-semibold small text-dark">{user?.name || 'User'}</div>
                                <div className="text-muted" style={{ fontSize: '0.7rem' }}>Admin</div>
                            </div>
                            <ChevronDown size={14} className="text-muted" />
                        </button>

                        {dropdownOpen && (
                            <ul className="dropdown-menu dropdown-menu-end show shadow-lg border-0 mt-2 animate-in fade-in slide-in-from-top-2 p-2" style={{ position: 'absolute', right: 0, minWidth: '200px' }}>
                                <li>
                                    <h6 className="dropdown-header text-uppercase small fw-bold text-muted my-1">Account</h6>
                                </li>
                                <li>
                                    <Link
                                        className="dropdown-item rounded-2 py-2 d-flex align-items-center gap-2"
                                        to="/profile"
                                        onClick={() => setDropdownOpen(false)}
                                    >
                                        <Settings size={16} className="text-primary" /> My Profile
                                    </Link>
                                </li>
                                <li><hr className="dropdown-divider opacity-50 my-2" /></li>
                                <li>
                                    <button
                                        className="dropdown-item rounded-2 py-2 d-flex align-items-center gap-2 text-danger"
                                        onClick={handleLogout}
                                    >
                                        <LogOut size={16} /> Logout
                                    </button>
                                </li>
                            </ul>
                        )}

                        {/* Backdrop for closing dropdown */}
                        {dropdownOpen && (
                            <div
                                style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }}
                                onClick={() => setDropdownOpen(false)}
                            />
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
