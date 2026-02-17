import React, { useState, useEffect } from "react";
import {
    Settings as LucideSettings,
    Bell,
    Shield,
    Palette,
    Database,
    Save,
    RotateCcw,
    Volume2,
    VolumeX,
    Sparkles,
    Layout,
    Globe,
    Lock,
    Eye,
    Monitor,
    Zap
} from "lucide-react";

const Settings = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [message, setMessage] = useState({ type: '', text: '' });

    // Settings State with more "premium" features
    const [settings, setSettings] = useState({
        appName: 'E-Services Pro',
        timezone: 'GMT+5 (Pakistan Standard Time)',
        currency: 'PKR',
        autoSave: true,
        sidebarMode: 'hover',
        theme: 'light',
        accentColor: '#3b82f6', // Default Blue
        glassmorphism: true,
        animations: 'energetic', // 'none', 'subtle', 'energetic'
        soundEffects: true,
        compactMode: false,
        defaultTax: true,
        defaultRoundOff: true,
        invoicePrefix: 'INV-',
        language: 'English',
        sessionTimeout: '24h'
    });

    useEffect(() => {
        const savedSettings = localStorage.getItem('app_settings');
        if (savedSettings) {
            setSettings(prev => ({ ...prev, ...JSON.parse(savedSettings) }));
        }
    }, []);

    const playSound = (type = 'success') => {
        if (!settings.soundEffects) return;
        // Simple beep frequency for demonstration
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(type === 'success' ? 880 : 440, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
    };

    const handleSave = () => {
        localStorage.setItem('app_settings', JSON.stringify(settings));
        setMessage({ type: 'success', text: 'Settings saved successfully! Modern vibes applied.' });
        playSound('success');
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        window.dispatchEvent(new Event('settingsChanged'));
    };

    const handleReset = () => {
        const defaults = {
            appName: 'E-Services Pro',
            timezone: 'GMT+5 (Pakistan Standard Time)',
            currency: 'PKR',
            autoSave: true,
            sidebarMode: 'hover',
            theme: 'light',
            accentColor: '#3b82f6',
            glassmorphism: true,
            animations: 'energetic',
            soundEffects: true,
            compactMode: false,
            defaultTax: true,
            defaultRoundOff: true,
            invoicePrefix: 'INV-',
            language: 'English',
            sessionTimeout: '24h'
        };
        setSettings(defaults);
        localStorage.setItem('app_settings', JSON.stringify(defaults));
        setMessage({ type: 'info', text: 'Settings reset to factory defaults.' });
        playSound('reset');
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        window.dispatchEvent(new Event('settingsChanged'));
    };

    const tabs = [
        { id: 'general', label: 'General', icon: LucideSettings, desc: 'App name, time & region' },
        { id: 'appearance', label: 'Magic Design', icon: Palette, desc: 'Themes, colors & FX' },
        { id: 'invoices', label: 'Invoice Logic', icon: Database, desc: 'Defaults & formatting' },
        { id: 'notifications', label: 'Alerts', icon: Bell, desc: 'Push & Email config' },
        { id: 'security', label: 'Privacy', icon: Shield, desc: 'Auth & Session data' },
    ];

    const accentColors = [
        { name: 'Default Blue', value: '#3b82f6' },
        { name: 'Royal Purple', value: '#8b5cf6' },
        { name: 'Emerald', value: '#10b981' },
        { name: 'Hot Pink', value: '#ec4899' },
        { name: 'Golden Sun', value: '#f59e0b' },
        { name: 'Crimson', value: '#ef4444' },
    ];

    return (
        <div className="container-fluid py-4 min-vh-100 animate-in fade-in duration-500">
            {/* Header with Glassmorphism feel */}
            <div className={`d-flex justify-content-between align-items-center mb-4 p-4 rounded-4 ${settings.glassmorphism ? 'bg-white bg-opacity-50 backdrop-blur-md shadow-sm border border-white border-opacity-30' : 'bg-white shadow-sm'}`}>
                <div>
                    <h2 className="fw-bold text-dark d-flex align-items-center gap-3 mb-1">
                        <div className="p-3 rounded-circle" style={{ background: settings.accentColor, color: '#fff', boxShadow: `0 8px 16px ${settings.accentColor}33` }}>
                            <Zap size={28} />
                        </div>
                        Premium Settings
                    </h2>
                    <p className="text-muted mb-0">Personalize your experience with advanced UI and system controls.</p>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-light d-flex align-items-center gap-2 px-4 py-2-5 rounded-3 hover-lift" onClick={handleReset}>
                        <RotateCcw size={18} /> Reset
                    </button>
                    <button className="btn d-flex align-items-center gap-2 px-4 py-2-5 rounded-3 shadow-lg hover-lift text-white"
                        style={{ background: settings.accentColor }}
                        onClick={handleSave}>
                        <Save size={18} /> Save Config
                    </button>
                </div>
            </div>

            {message.text && (
                <div className={`alert alert-${message.type} animate-in slide-in-from-top-2 shadow-sm rounded-3 border-0 d-flex align-items-center gap-2`}>
                    <Sparkles size={18} /> {message.text}
                </div>
            )}

            <div className="row g-4">
                {/* Modern Navigation Sidebar */}
                <div className="col-lg-3">
                    <div className="card border-0 shadow-sm p-3 rounded-4 bg-white h-100">
                        <div className="nav flex-column nav-pills gap-2">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    className={`nav-link d-flex align-items-center gap-3 p-3 rounded-4 text-start transition-all ${activeTab === tab.id ? 'active' : 'text-muted hover-bg-light'}`}
                                    style={{
                                        backgroundColor: activeTab === tab.id ? settings.accentColor : 'transparent',
                                        boxShadow: activeTab === tab.id ? `0 8px 15px ${settings.accentColor}44` : 'none'
                                    }}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    <div className={`p-2 rounded-3 ${activeTab === tab.id ? 'bg-white bg-opacity-20' : 'bg-light text-muted'}`}>
                                        <tab.icon size={20} />
                                    </div>
                                    <div>
                                        <div className="fw-bold d-block font-inter" style={{ fontSize: '0.9rem' }}>{tab.label}</div>
                                        <div className="small opacity-75 d-block" style={{ fontSize: '0.75rem' }}>{tab.desc}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="col-lg-9">
                    <div className="card border-0 shadow-sm rounded-4 h-100 bg-white overflow-hidden">
                        <div className="card-body p-4 p-md-5">
                            {activeTab === 'general' && (
                                <div className="animate-in fade-in duration-300 slide-in-from-bottom-2">
                                    <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                        <Monitor size={20} className="text-secondary" /> General Preferences
                                    </h5>
                                    <div className="row g-4">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label className="form-label fw-bold small text-muted text-uppercase mb-2">Platform Name</label>
                                                <div className="input-group bg-light rounded-3 overflow-hidden border-0">
                                                    <span className="input-group-text bg-transparent border-0 pe-0"><Layout size={18} className="text-muted" /></span>
                                                    <input
                                                        type="text"
                                                        className="form-control bg-transparent border-0 py-3"
                                                        value={settings.appName}
                                                        onChange={e => setSettings({ ...settings, appName: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label className="form-label fw-bold small text-muted text-uppercase mb-2">Active Language</label>
                                                <div className="input-group bg-light rounded-3 overflow-hidden border-0">
                                                    <span className="input-group-text bg-transparent border-0 pe-0"><Globe size={18} className="text-muted" /></span>
                                                    <select
                                                        className="form-select bg-transparent border-0 py-3"
                                                        value={settings.language}
                                                        onChange={e => setSettings({ ...settings, language: e.target.value })}
                                                    >
                                                        <option>English</option>
                                                        <option>Urdu (اردو)</option>
                                                        <option>Arabic (العربية)</option>
                                                        <option>Hindi (हिन्दी)</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-12 mt-5">
                                            <div className="p-4 rounded-4 bg-light border-start border-4" style={{ borderColor: settings.accentColor }}>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="bg-white p-3 rounded-circle shadow-sm"><Zap size={22} style={{ color: settings.accentColor }} /></div>
                                                        <div>
                                                            <h6 className="fw-bold mb-1">Intelligent Auto-save</h6>
                                                            <p className="small text-muted mb-0">Instant sync across all documents while you type.</p>
                                                        </div>
                                                    </div>
                                                    <div className="form-check form-switch scale-125">
                                                        <input
                                                            className="form-check-input custom-switch"
                                                            type="checkbox"
                                                            checked={settings.autoSave}
                                                            onChange={e => setSettings({ ...settings, autoSave: e.target.checked })}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'appearance' && (
                                <div className="animate-in fade-in duration-300 slide-in-from-bottom-2">
                                    <h5 className="fw-bold mb-4">Magic Design & Aesthetics</h5>

                                    <div className="mb-5">
                                        <label className="form-label fw-bold small text-muted text-uppercase mb-3">Accent Experience Color</label>
                                        <div className="d-flex flex-wrap gap-3">
                                            {accentColors.map(color => (
                                                <div
                                                    key={color.value}
                                                    onClick={() => setSettings({ ...settings, accentColor: color.value })}
                                                    className={`cursor-pointer rounded-circle p-1 transition-all hover-scale ${settings.accentColor === color.value ? 'ring-offset-2 shadow-lg scale-110' : 'opacity-60'}`}
                                                    style={{
                                                        width: '45px',
                                                        height: '45px',
                                                        background: color.value,
                                                        border: settings.accentColor === color.value ? '3px solid #fff' : 'none',
                                                        boxShadow: settings.accentColor === color.value ? `0 0 15px ${color.value}88` : 'none'
                                                    }}
                                                    title={color.name}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    <div className="row g-4 mb-5">
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted text-uppercase mb-3">Primary Theme</label>
                                            <div className="d-flex gap-3">
                                                <div
                                                    className={`flex-fill p-4 rounded-4 cursor-pointer border-2 transition-all ${settings.theme === 'light' ? 'border-primary bg-light shadow-md' : 'border-light bg-white text-muted opacity-50'}`}
                                                    style={{ borderColor: settings.theme === 'light' ? settings.accentColor : '#eee' }}
                                                    onClick={() => setSettings({ ...settings, theme: 'light' })}
                                                >
                                                    <div className="bg-white shadow-sm rounded-3 mb-2 p-3 d-flex justify-content-center">
                                                        <Monitor size={24} className="text-secondary" />
                                                    </div>
                                                    <div className="text-center fw-bold">Day Mode</div>
                                                </div>
                                                <div
                                                    className={`flex-fill p-4 rounded-4 cursor-pointer border-2 transition-all ${settings.theme === 'dark' ? 'border-primary bg-dark text-white shadow-md' : 'border-light bg-white text-muted opacity-50'}`}
                                                    style={{ borderColor: settings.theme === 'dark' ? settings.accentColor : '#eee' }}
                                                    onClick={() => setSettings({ ...settings, theme: 'dark' })}
                                                >
                                                    <div className="bg-secondary bg-opacity-20 shadow-sm rounded-3 mb-2 p-3 d-flex justify-content-center">
                                                        <Monitor size={24} className="text-white" />
                                                    </div>
                                                    <div className="text-center fw-bold">Deep Night</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted text-uppercase mb-3">UI Animation Punch</label>
                                            <div className="p-2 bg-light rounded-4">
                                                <div className="nav nav-pills nav-fill">
                                                    {['none', 'subtle', 'energetic'].map(mode => (
                                                        <button
                                                            key={mode}
                                                            className={`nav-link rounded-3 py-2 text-capitalize ${settings.animations === mode ? 'text-white' : 'text-muted'}`}
                                                            style={{
                                                                backgroundColor: settings.animations === mode ? settings.accentColor : 'transparent',
                                                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                                                            }}
                                                            onClick={() => setSettings({ ...settings, animations: mode })}
                                                        >
                                                            {mode}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="mt-4 p-3 rounded-4 bg-white border d-flex align-items-center justify-content-between shadow-sm">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div className="bg-info bg-opacity-10 p-2 rounded-3 text-info"><Sparkles size={18} /></div>
                                                    <span className="fw-bold small">Glassmorphism Effects</span>
                                                </div>
                                                <div className="form-check form-switch">
                                                    <input className="form-check-input" type="checkbox" checked={settings.glassmorphism} onChange={e => setSettings({ ...settings, glassmorphism: e.target.checked })} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-4 bg-light">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="d-flex align-items-center gap-3">
                                                <div className={`p-3 rounded-circle bg-white shadow-sm ${settings.soundEffects ? 'text-primary' : 'text-muted opacity-50'}`}>
                                                    {settings.soundEffects ? <Volume2 size={24} /> : <VolumeX size={24} />}
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-1">System Soundscape</h6>
                                                    <p className="small text-muted mb-0">Haptic sounds for success, error and interactions.</p>
                                                </div>
                                            </div>
                                            <button
                                                className={`btn btn-sm px-4 rounded-pill fw-bold transition-all ${settings.soundEffects ? 'btn-primary shadow-sm' : 'btn-outline-secondary'}`}
                                                style={{ backgroundColor: settings.soundEffects ? settings.accentColor : 'transparent' }}
                                                onClick={() => setSettings({ ...settings, soundEffects: !settings.soundEffects })}
                                            >
                                                {settings.soundEffects ? 'Mute' : 'Enable'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'invoices' && (
                                <div className="animate-in fade-in duration-300 slide-in-from-bottom-2">
                                    <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                                        <Database size={20} className="text-secondary" /> Invoice Generation Engine
                                    </h5>
                                    <div className="row g-4">
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted text-uppercase mb-2">Default Global Currency</label>
                                            <div className="bg-light p-3 rounded-4 border d-flex align-items-center">
                                                <span className="me-3 fw-bold text-muted h4 mb-0">₨</span>
                                                <select
                                                    className="form-select bg-transparent border-0 fw-bold"
                                                    value={settings.currency}
                                                    onChange={e => setSettings({ ...settings, currency: e.target.value })}
                                                >
                                                    <option value="PKR">PKR - Pakistani Rupee</option>
                                                    <option value="USD">USD - United States Dollar</option>
                                                    <option value="EUR">EUR - Euro Zone</option>
                                                    <option value="GBP">GBP - British Pound</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold small text-muted text-uppercase mb-2">Invoice Serial Prefix</label>
                                            <div className="bg-light p-3 rounded-4 border d-flex align-items-center">
                                                <span className="bg-white px-2 py-1 rounded small fw-bold text-muted border me-2">AUTO</span>
                                                <input
                                                    type="text"
                                                    className="form-control bg-transparent border-0 fw-bold"
                                                    value={settings.invoicePrefix}
                                                    onChange={e => setSettings({ ...settings, invoicePrefix: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6 mt-4">
                                            <div className={`p-4 rounded-4 border-2 transition-all ${settings.defaultTax ? 'bg-success bg-opacity-5 border-success border-opacity-20' : 'bg-light border-light'}`}>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div>
                                                        <h6 className="fw-bold mb-1">Tax Management</h6>
                                                        <p className="small text-muted mb-0">Auto-calculate GST/Tax on every record.</p>
                                                    </div>
                                                    <div className="form-check form-switch scale-125">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            checked={settings.defaultTax}
                                                            onChange={e => setSettings({ ...settings, defaultTax: e.target.checked })}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mt-4">
                                            <div className={`p-4 rounded-4 border-2 transition-all ${settings.defaultRoundOff ? 'bg-primary bg-opacity-5 border-primary border-opacity-20' : 'bg-light border-light'}`}>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div>
                                                        <h6 className="fw-bold mb-1">Smart Rounding</h6>
                                                        <p className="small text-muted mb-0">Round off fractions to nearest base.</p>
                                                    </div>
                                                    <div className="form-check form-switch scale-125">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            checked={settings.defaultRoundOff}
                                                            onChange={e => setSettings({ ...settings, defaultRoundOff: e.target.checked })}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {(activeTab === 'notifications' || activeTab === 'security') && (
                                <div className="text-center py-5 animate-in fade-in slide-in-from-bottom-2">
                                    <div className="bg-light rounded-circle d-inline-flex p-5 mb-4 text-muted position-relative shadow-sm border border-white">
                                        <div className="position-absolute translate-middle-x start-50 top-0 mt-n2">
                                            <span className="badge rounded-pill bg-warning text-dark px-3 py-2 shadow-sm border border-white">STAY TUNED</span>
                                        </div>
                                        {React.createElement(tabs.find(t => t.id === activeTab).icon, { size: 64, strokeWidth: 1.5, style: { color: settings.accentColor } })}
                                    </div>
                                    <h4 className="fw-bold">{tabs.find(t => t.id === activeTab).label} Experience</h4>
                                    <p className="text-muted mx-auto mb-4" style={{ maxWidth: '450px' }}>
                                        Our engineering team is handcrafting this module with advanced {activeTab === 'security' ? 'Biometrics and OAuth' : 'Real-time Push and Email'} capabilities. Premium members get early access.
                                    </p>
                                    <button className="btn btn-outline-secondary px-5 py-3 rounded-pill fw-bold" disabled>
                                        <Lock size={18} className="me-2" /> Unlocks in next build
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Premium Styles */}
            <style>{`
                .backdrop-blur-md { backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
                .hover-lift { transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1); }
                .hover-lift:hover { transform: translateY(-3px); }
                .scale-125 { transform: scale(1.25); }
                .hover-scale:hover { transform: scale(1.1); }
                .shadow-md { box-shadow: 0 10px 25px rgba(0,0,0,0.05); }
                .font-inter { font-family: 'Inter', sans-serif; }
                .custom-switch:checked { background-color: ${settings.accentColor}; border-color: ${settings.accentColor}; }
                
                @keyframes bounce-in {
                    0% { transform: scale(0.9); opacity: 0; }
                    50% { transform: scale(1.05); }
                    100% { transform: scale(1); opacity: 1; }
                }

                ${settings.animations === 'energetic' ? `
                    .card { animation: bounce-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
                    .nav-link { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) !important; }
                ` : ''}

                ${settings.animations === 'none' ? `
                    * { animation: none !important; transition: none !important; }
                ` : ''}
                
                .hover-bg-light:hover { background-color: rgba(0,0,0,0.03); }
            `}</style>
        </div>
    );
};

export default Settings;
