import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    ShoppingCart,
    MessageSquare,
    Settings,
    LogOut,
    Video,
    Tags,
    Bell,
    HelpCircle,
    Search,
    Mail,
    Menu,
    X,
    ChevronDown,
    ChevronRight,
    BarChart3,
    FileText,
    Map as MapIcon,
    DollarSign,
    CheckCircle2,
    AlertCircle,
    Info,
    Clock
} from 'lucide-react';

const AdminLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [tourDropdownOpen, setTourDropdownOpen] = useState(false);

    // Get user data from localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{"name": "Admin User", "email": "admin@example.com"}');

    const navItems = [
        { type: 'heading', label: 'Dashboard' },
        { path: '/admin/home-banner', icon: Video, label: 'Home Banner' },
        { path: '/admin/tour-types', icon: Tags, label: 'Tour Types' },
        { type: 'heading', label: 'Tour Management' },
        { path: '/admin/tour?view=tours', icon: MapIcon, label: 'All Packages' },
        { path: '/admin/tour?view=schedule', icon: Clock, label: 'Pick-up & Drop' },
        { path: '/admin/tour?view=itinerary', icon: FileText, label: 'Itinerary' },
        { path: '/admin/tour?view=pricing', icon: DollarSign, label: 'Pricing' },
        { path: '/admin/tour?view=faqs', icon: HelpCircle, label: 'FAQs' },
        { path: '/admin/tour?view=includes', icon: CheckCircle2, label: 'Includes' },
        { path: '/admin/tour?view=excludes', icon: AlertCircle, label: 'Excludes' },
        { path: '/admin/tour?view=terms', icon: Info, label: 'Terms' },
        { path: '/admin/tour?view=whyChooseUs', icon: MessageSquare, label: 'Why Choose Us' },
        { path: '/admin/tour?view=gallery', icon: Video, label: 'Gallery' },
    ];

    // const bottomItems = [
    //     { path: '/admin/config', icon: Settings, label: 'Settings' },
    // ];

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const isActive = (path) => {
        if (!path) return false;
        const currentPath = location.pathname + location.search;
        if (path.includes('?')) {
            return currentPath === path;
        }
        return location.pathname === path;
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full py-6">
            {/* Logo */}
            <div className="px-6 mb-4 flex items-center justify-center gap-3">
                <div className="p-2 rounded-lg">
                    <img src="https://res.cloudinary.com/df6zfllcw/image/upload/v1770807345/Grey_Logo_PNG_1_uztzu7.png" alt="Logo" className="h-20 w-20 object-contain" />
                </div>
                {/* <h1 className="text-xl font-bold tracking-tight text-white">ProfitPulse</h1> */}
            </div>

            {/* Main Nav */}
            <nav className="flex-1 px-4 space-y-1">
                {navItems.map((item, index) => (
                    <div key={item.label || index}>
                        {item.type === 'heading' ? (
                            <div className="px-4 pt-4 pb-2 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                                {item.label}
                            </div>
                        ) : item.isDropdown ? (
                            <div className="space-y-1">
                                <button
                                    onClick={() => setTourDropdownOpen(!tourDropdownOpen)}
                                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${location.pathname.includes(item.path)
                                        ? 'bg-white text-[#4f5b50]'
                                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <item.icon size={20} />
                                        <span className="font-medium">{item.label}</span>
                                    </div>
                                    {tourDropdownOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                </button>
                                {tourDropdownOpen && (
                                    <div className="ml-10 space-y-1">
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.path}
                                                to={child.path}
                                                className={`block px-4 py-2 text-sm rounded-lg transition-colors ${location.pathname + location.search === child.path
                                                    ? 'text-white font-bold'
                                                    : 'text-white/60 hover:text-white'
                                                    }`}
                                            >
                                                {child.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive(item.path)
                                    ? 'bg-white text-[#4f5b50] shadow-lg'
                                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                <item.icon size={20} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        )}
                    </div>
                ))}
            </nav>

            {/* Bottom Nav */}
            <div className="px-4 mt-auto pt-6 border-t border-white/10 space-y-2">
                {/* {bottomItems.map((item) => (
                    <Link
                        key={item.label}
                        to={item.path}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200"
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))} */}
                {/* <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/10 transition-all duration-200"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button> */}
            </div>
        </div>
    );

    return (
        <div className="flex h-screen bg-[#f8f7f2] font-sans">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col w-72 bg-[#4f5b50] shadow-2xl transition-all duration-300">
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
                    <aside className="fixed inset-y-0 left-0 w-72 bg-[#4f5b50] shadow-2xl">
                        <button
                            className="absolute top-6 right-4 text-white/70 hover:text-white"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <X size={24} />
                        </button>
                        <SidebarContent />
                    </aside>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-20 px-4 sm:px-8 border-b border-gray-100 flex items-center justify-between bg-white lg:bg-transparent">
                    <div className="flex items-center gap-4">
                        <button
                            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg text-gray-600"
                            onClick={() => setMobileMenuOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                        <h2 className="text-2xl font-bold text-gray-800">
                            {navItems.find(item => isActive(item.path))?.label || 'Dashboard'}
                        </h2>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-6">
                      

                        <div className="flex items-center gap-3 pl-3 sm:pl-6 border-l border-gray-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-gray-900">{user.name}</p>
                                <p className="text-xs text-gray-500">{user.email}</p>
                            </div>
                            <img
                                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=4f5b50&color=fff`}
                                alt="User"
                                className="h-10 w-10 sm:h-12 sm:w-12 rounded-2xl border-2 border-white shadow-sm"
                            />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#f8f7f2] relative">
                    <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-white/20 to-transparent pointer-events-none"></div>
                    <div className="relative z-10 mx-auto max-w-7xl">
                        <Outlet />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
