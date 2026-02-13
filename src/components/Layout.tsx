import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X, Sun, Moon, Facebook, Linkedin, ExternalLink, Search, Globe, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Layout = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const { isDarkMode, toggleDarkMode } = useTheme();
    const location = useLocation();

    const isLoginPage = location.pathname === '/scan';

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#0f172a] font-sans transition-colors duration-300" dir="rtl">
            {/* Navbar */}
            <nav className="bg-white dark:bg-[#1e293b] shadow-soft sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20">
                        <div className="flex items-center gap-8">
                            <Link to="/" className="flex-shrink-0 flex items-center gap-2 group transition-transform hover:scale-105 active:scale-95">
                                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary-500/30 transition-shadow">
                                    <Activity className="h-6 w-6 text-white" />
                                </div>
                                <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">صحتي</span>
                            </Link>

                            {/* Search functionality (Desktop) */}
                            <div className="relative group hidden xl:block">
                                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                                <input
                                    type="text"
                                    placeholder="البحث في المنصة..."
                                    className="pr-12 pl-4 py-3 bg-[#F5F5F5] dark:bg-slate-800 border border-transparent focus:border-[#E0E0E0] rounded-xl text-sm focus:ring-4 focus:ring-primary-500/10 w-64 transition-all"
                                />
                            </div>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden sm:flex sm:items-center sm:gap-[24px]">
                            {/* Language Toggle */}
                            <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-black text-[#424242] dark:text-slate-300 hover:bg-[#F5F5F5] dark:hover:bg-slate-800 transition-all">
                                <Globe className="w-5 h-5 text-primary-600" />
                                <span>العربية (AR)</span>
                                <ChevronDown className="w-4 h-4 opacity-50" />
                            </button>

                            {/* Dark Mode */}
                            <button
                                onClick={toggleDarkMode}
                                className="p-3 rounded-full bg-[#F5F5F5] dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary-600 hover:bg-white dark:hover:bg-slate-700 transition-all border border-transparent hover:border-[#E0E0E0] shadow-sm relative group"
                                title={isDarkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
                            >
                                {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
                                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                                    {isDarkMode ? 'تبديل للنهاري' : 'تبديل لليلي'}
                                </span>
                            </button>

                            {/* Login Dropdown/Button */}
                            <div className="flex items-center gap-3">
                                <Link
                                    to="/scan"
                                    className="px-6 py-3 bg-[#1976D2] text-white rounded-xl text-[15px] font-black shadow-md hover:bg-[#1565C0] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                                >
                                    دخول المرضى
                                </Link>
                                <a
                                    href="https://wathqq.vercel.app/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-3 bg-[#F5F5F5] dark:bg-slate-800 border border-[#E0E0E0] dark:border-slate-700 text-[#424242] dark:text-slate-300 hover:bg-[#EEEEEE] dark:hover:bg-slate-700 rounded-xl text-[15px] font-black transition-all duration-300 flex items-center gap-2"
                                >
                                    دخول الأطباء
                                    <ExternalLink className="w-4 h-4 opacity-50" />
                                </a>
                            </div>
                        </div>

                        {/* Mobile menu button */}
                        <div className="flex items-center sm:hidden gap-3">
                            <button
                                onClick={toggleDarkMode}
                                className="p-2.5 rounded-xl bg-[#F5F5F5] dark:bg-slate-800 text-slate-600"
                            >
                                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                            </button>
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="inline-flex items-center justify-center p-2.5 rounded-xl text-gray-400 dark:text-gray-300 bg-[#F5F5F5] dark:bg-slate-800 transition-colors"
                            >
                                <span className="sr-only">Open main menu</span>
                                {isMenuOpen ? (
                                    <X className="block h-6 w-6" aria-hidden="true" />
                                ) : (
                                    <Menu className="block h-6 w-6" aria-hidden="true" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="sm:hidden bg-white dark:bg-[#1e293b] border-t border-gray-100 dark:border-gray-800 transition-all animate-in slide-in-from-top-4 duration-300 pb-6">
                        <div className="pt-4 space-y-2 px-4 text-right">
                            <Link
                                to="/scan"
                                className="block px-4 py-4 rounded-2xl bg-primary-50 text-primary-700 font-black text-lg"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                تسجيل دخول المرضى
                            </Link>
                            <a
                                href="https://wathqq.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between px-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-black"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <span>دخول الأطباء (خارجي)</span>
                                <ExternalLink className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Footer - Only shown if NOT on login page */}
            {!isLoginPage && (
                <footer className="bg-[#263238] text-slate-300">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 mb-20" dir="rtl">
                            {/* Column 1: Logo & About */}
                            <div className="space-y-8">
                                <Link to="/" className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-[#1976D2] rounded-2xl flex items-center justify-center shadow-lg">
                                        <Activity className="h-7 w-7 text-white" />
                                    </div>
                                    <span className="text-3xl font-black text-white tracking-tight">صحتي</span>
                                </Link>
                                <p className="text-[#B0BEC5] leading-relaxed text-base">
                                    المنصة الأكثر أماناً لإدارة سجلاتك الطبية الذكية. نوفر لك ولعائلتك تجربة رعاية صحية متكاملة وسهلة الوصول.
                                </p>
                                <div className="flex gap-4">
                                    {[Facebook, Linkedin].map((Icon, idx) => (
                                        <a
                                            key={idx}
                                            href="#"
                                            className="w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center hover:bg-[#1976D2] hover:text-white transition-all hover:-translate-y-1 border border-slate-700"
                                        >
                                            <Icon className="w-5 h-5" />
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* Column 2: Quick Links */}
                            <div>
                                <h3 className="text-white font-black text-lg mb-8">روابط سريعة</h3>
                                <ul className="space-y-4 text-base">
                                    {['نظرة عامة على الملف', 'الأدوية والوصفات', 'بطاقة الطوارئ الذكية'].map((item, idx) => (
                                        <li key={idx}>
                                            <Link to="/scan" className="text-[#B0BEC5] hover:text-[#64B5F6] transition-all flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100"></span>
                                                {item}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Column 3: Support */}
                            <div>
                                <h3 className="text-white font-black text-lg mb-8">الدعم والقانوني</h3>
                                <ul className="space-y-4 text-base">
                                    {['الأسئلة الشائعة', 'تواصل معنا'].map((item, idx) => (
                                        <li key={idx}>
                                            <Link to={item === 'الأسئلة الشائعة' ? '/faq' : '/contact'} className="text-[#B0BEC5] hover:text-[#64B5F6] transition-all">
                                                {item}
                                            </Link>
                                        </li>
                                    ))}
                                    <li><Link to="/privacy" className="text-[#64B5F6] font-bold hover:underline">سياسة الخصوصية</Link></li>
                                    <li><Link to="/terms" className="text-[#64B5F6] font-bold hover:underline">شروط الاستخدام</Link></li>
                                </ul>
                            </div>

                            {/* Column 4: Newsletter */}
                            <div>
                                <h3 className="text-white font-black text-lg mb-8">النشرة البريدية</h3>
                                <p className="text-[#B0BEC5] mb-6 text-base">كن أول من يعرف عن التحديثات والمميزات الجديدة.</p>
                                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                                    <input
                                        type="email"
                                        placeholder="بريدك الإلكتروني"
                                        className="bg-slate-800/50 border border-slate-700 rounded-xl px-5 py-3.5 w-full focus:ring-2 focus:ring-[#1976D2] text-white text-sm transition-all"
                                    />
                                    <button type="submit" className="w-full h-14 bg-[#1976D2] text-white rounded-xl font-black shadow-lg hover:bg-[#1565C0] transition-all">
                                        اشترك الآن
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div className="bg-black/20 py-10 border-t border-slate-700/30 text-center">
                        <p className="text-[#B0BEC5] text-[15px] font-medium tracking-wide">
                            &copy; 2026 جميع الحقوق محفوظة لـ صحتي - صنع بكل حب في مصر <span className="text-red-500 mx-1">❤</span>
                        </p>
                    </div>
                </footer>
            )}
        </div>
    );
};
