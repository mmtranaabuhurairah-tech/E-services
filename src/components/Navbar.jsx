import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, LogOut, Settings, ChevronDown, Building2 } from "lucide-react";
import { fetchCompanies } from "../services/api";

const Navbar = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [companies, setCompanies] = useState([]);
    const [activeCompanyId, setActiveCompanyId] = useState(localStorage.getItem('activeCompanyId') || '');
    const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
    const [settings, setSettings] = useState({
        appName: 'E-Services Pro',
        theme: 'light',
        accentColor: '#3b82f6',
        glassmorphism: true
    });

    useEffect(() => {
        const loadSettings = () => {
            const saved = localStorage.getItem('app_settings');
            if (saved) {
                setSettings(prev => ({ ...prev, ...JSON.parse(saved) }));
            }
        };

        loadSettings();
        window.addEventListener('settingsChanged', loadSettings);

        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                setUser({ name: 'User' });
            }
        }

        const loadCompaniesData = async () => {
            try {
                const { data } = await fetchCompanies();
                setCompanies(data || []);

                // Set default active company if none selected
                if (!localStorage.getItem('activeCompanyId') && data?.length > 0) {
                    localStorage.setItem('activeCompanyId', data[0].id);
                    setActiveCompanyId(data[0].id);
                }
            } catch (error) {
                console.error("Failed to load companies for switcher", error);
            }
        };
        loadCompaniesData();

        return () => window.removeEventListener('settingsChanged', loadSettings);
    }, []);

    useEffect(() => {
        document.title = settings.appName;
    }, [settings.appName]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('activeCompanyId');
        navigate('/login');
    };

    const handleCompanySwitch = (id) => {
        localStorage.setItem('activeCompanyId', id);
        setActiveCompanyId(id);
        setCompanyDropdownOpen(false);
        // Refresh page or trigger context update to reload data for the new company
        window.location.reload();
    };

    const activeCompany = companies.find(c => String(c.id) === String(activeCompanyId));

    return (
        <nav
            className={`navbar navbar-expand-lg border-bottom sticky-top px-4 py-2 ${settings.theme === 'dark' ? 'bg-dark text-white' : 'bg-white text-dark'} ${settings.glassmorphism ? 'bg-opacity-70 backdrop-blur-md' : 'shadow-sm'}`}
            style={{
                zIndex: 900,
                borderBottomColor: settings.theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                '--bs-primary': settings.accentColor,
            }}
        >
            <div className="container-fluid">
                {/* Left side: Company Switcher */}
                <div className="d-flex align-items-center">
                    <div className="dropdown">
                        <button
                            className="btn d-flex align-items-center gap-2 px-3 py-1-5 rounded-3 fw-semibold shadow-sm"
                            style={{
                                border: `1.5px solid ${settings.accentColor}`,
                                color: settings.accentColor,
                                background: 'transparent'
                            }}
                            type="button"
                            onClick={() => setCompanyDropdownOpen(!companyDropdownOpen)}
                        >
                            <Building2 size={18} />
                            <span className="d-none d-lg-inline">{activeCompany ? activeCompany.companyName : 'Select Company'}</span>
                            <ChevronDown size={14} />
                        </button>

                        {companyDropdownOpen && (
                            <ul className="dropdown-menu show shadow-lg border-0 mt-2 p-2" style={{ position: 'absolute', minWidth: '250px', zIndex: 1000 }}>
                                <li><h6 className="dropdown-header text-uppercase small fw-bold text-muted my-1">Switch Business</h6></li>
                                {companies.map(comp => (
                                    <li key={comp.id}>
                                        <button
                                            className="dropdown-item rounded-2 py-2 d-flex align-items-center justify-content-between"
                                            onClick={() => handleCompanySwitch(comp.id)}
                                            style={{
                                                backgroundColor: String(activeCompanyId) === String(comp.id) ? `${settings.accentColor}15` : 'transparent',
                                                color: String(activeCompanyId) === String(comp.id) ? settings.accentColor : 'inherit'
                                            }}
                                        >
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="rounded-circle d-flex align-items-center justify-content-center"
                                                    style={{ width: 28, height: 28, background: String(activeCompanyId) === String(comp.id) ? settings.accentColor : '#f1f5f9', color: String(activeCompanyId) === String(comp.id) ? '#fff' : settings.accentColor }}>
                                                    <Building2 size={14} />
                                                </div>
                                                <span className={`small ${String(activeCompanyId) === String(comp.id) ? 'fw-bold' : 'fw-medium'}`}>{comp.companyName}</span>
                                            </div>
                                            {String(activeCompanyId) === String(comp.id) && (
                                                <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 16, height: 16, background: settings.accentColor }}>
                                                    <div style={{ width: 6, height: 6, background: '#fff', borderRadius: '50%' }} />
                                                </div>
                                            )}
                                        </button>
                                    </li>
                                ))}
                                {companies.length === 0 && <li className="px-3 py-2 text-muted small">No companies found</li>}
                            </ul>
                        )}

                        {companyDropdownOpen && (
                            <div
                                style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999 }}
                                onClick={() => setCompanyDropdownOpen(false)}
                            />
                        )}
                    </div>
                </div>

                <div className="d-flex align-items-center ms-auto gap-3">
                    <div className="dropdown">
                        <button
                            className="btn btn-light bg-transparent border-0 d-flex align-items-center gap-2 p-1 pe-3 rounded-pill hover-bg-light"
                            type="button"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                        >
                            <div className="text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                                style={{ width: 36, height: 36, background: settings.accentColor }}>
                                <User size={18} />
                            </div>
                            <div className="d-none d-md-block text-start">
                                <div className={`fw-semibold small ${settings.theme === 'dark' ? 'text-white' : 'text-dark'}`}>{user?.name || 'User'}</div>
                                <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                                    {user?.role === 'SUPER_ADMIN' ? 'Super Admin' : user?.role === 'ADMIN' ? 'Admin' : 'User'}
                                </div>
                            </div>
                            <ChevronDown size={14} className="text-muted" />
                        </button>

                        {dropdownOpen && (
                            <ul className="dropdown-menu dropdown-menu-end show shadow-lg border-0 mt-2 p-2" style={{ position: 'absolute', right: 0, minWidth: '200px', zIndex: 1000 }}>
                                <li><h6 className="dropdown-header text-uppercase small fw-bold text-muted my-1">Account</h6></li>
                                <li>
                                    <Link className="dropdown-item rounded-2 py-2 d-flex align-items-center gap-2" to="/profile" onClick={() => setDropdownOpen(false)}>
                                        <User size={16} style={{ color: settings.accentColor }} /> My Profile
                                    </Link>
                                </li>
                                <li><hr className="dropdown-divider opacity-50 my-2" /></li>
                                <li>
                                    <button className="dropdown-item rounded-2 py-2 d-flex align-items-center gap-2 text-danger" onClick={handleLogout}>
                                        <LogOut size={16} /> Logout
                                    </button>
                                </li>
                            </ul>
                        )}

                        {dropdownOpen && (
                            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }} onClick={() => setDropdownOpen(false)} />
                        )}
                    </div>
                </div>
            </div>
            <style>{`
                .backdrop-blur-md { backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
                .hover-bg-light:hover { background-color: rgba(0,0,0,0.05) !important; }
            `}</style>
        </nav>
    );
};

export default Navbar;
