import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Pill, Activity, Calendar, FileText, LogOut, Lock, Sun, Moon, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Patient } from '../types';
import { getPatientByPatientId } from '../utils/storage';
import { OverviewTab } from '../components/portal/OverviewTab';
import { MedicationsTab } from '../components/portal/MedicationsTab';
import { VitalsTab } from '../components/portal/VitalsTab';
import { AppointmentsTab } from '../components/portal/AppointmentsTab';
import { EmergencyCardTab } from '../components/portal/EmergencyCardTab';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { EditProfileModal } from '../components/ui/EditProfileModal';
import { savePatient } from '../utils/storage';

export const PatientPortal = () => {
    const { patientId } = useParams();
    const navigate = useNavigate();
    const { isDarkMode, toggleDarkMode } = useTheme();
    const [patient, setPatient] = useState<Patient | null>(null);
    const [activeTab, setActiveTab] = useState('overview');
    const [isVerified, setIsVerified] = useState(false);

    // PIN Verification State
    const [enteredPin, setEnteredPin] = useState('');
    const [pinError, setPinError] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    useEffect(() => {
        if (patientId) {
            const data = getPatientByPatientId(patientId);
            if (data) {
                setPatient(data);
            } else {
                // Redirect if not found
                navigate('/');
            }
        }
    }, [patientId, navigate]);

    const handlePinSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (attempts >= 3) {
            setPinError('تم قفل الحساب مؤقتاً لمحاولات خاطئة متعددة. حاول لاحقاً.');
            return;
        }

        if (patient && enteredPin === patient.pin) {
            setIsVerified(true);
        } else {
            setAttempts(prev => prev + 1);
            setPinError('رمز PIN غير صحيح');
            setEnteredPin('');
        }
    };

    const handleLogout = () => {
        setIsVerified(false);
        setEnteredPin('');
        navigate('/');
    };

    const handleEditProfile = () => {
        setIsEditModalOpen(true);
    };

    const handleProfileUpdate = (data: { name: string; phone: string; email?: string; address?: string }) => {
        if (!patient) return;

        const updatedPatient = {
            ...patient,
            name: data.name,
            phone: data.phone,
            email: data.email,
            address: data.address
        };

        setPatient(updatedPatient);
        savePatient(updatedPatient);
    };

    if (!patient) return <div className="flex h-screen items-center justify-center p-4">جاري التحميل...</div>;

    // PIN Verification Screen
    if (!isVerified) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 transition-colors duration-300">
                <div className="bg-white dark:bg-slate-900 p-12 rounded-card shadow-premium w-full max-w-md text-center border border-slate-100 dark:border-slate-800 transition-colors duration-300">
                    <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                        <Lock className="w-10 h-10" />
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">مرحباً، {patient.name.split(' ')[0]}</h1>
                    <p className="text-slate-500 dark:text-slate-400 mb-10 font-medium">يرجى إدخال رمز PIN المكون من 4 أرقام</p>

                    <form onSubmit={handlePinSubmit} className="space-y-8">
                        <div className="relative group">
                            <Input
                                type="password"
                                maxLength={4}
                                placeholder="• • • •"
                                className="text-center text-4xl tracking-[0.5em] h-20 font-black border-2 focus:border-primary-500 focus:ring-primary-500/10 transition-all rounded-button"
                                value={enteredPin}
                                onChange={e => {
                                    setEnteredPin(e.target.value.replace(/\D/g, ''));
                                    setPinError('');
                                }}
                                autoFocus
                            />
                        </div>
                        {pinError && (
                            <div className="flex items-center justify-center gap-2 text-red-600 bg-red-50 dark:bg-red-900/20 py-3 rounded-xl border border-red-100 dark:border-red-900/30 animate-in fade-in zoom-in duration-300">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span className="font-bold text-sm">{pinError}</span>
                            </div>
                        )}
                        <Button type="submit" size="lg" className="w-full h-14 text-xl font-black shadow-premium">
                            دخول آمن
                        </Button>
                    </form>

                    <p className="mt-10 text-xs text-slate-400 dark:text-slate-500 font-bold">
                        نسيت رمز PIN؟ يرجى مراجعة إدارة المستشفى
                    </p>
                </div>
            </div>
        );
    }

    const tabs = [
        { id: 'overview', label: 'نظرة عامة', icon: LayoutDashboard },
        { id: 'medications', label: 'أدويتي', icon: Pill },
        { id: 'vitals', label: 'العلامات الحيوية', icon: Activity },
        { id: 'appointments', label: 'المواعيد', icon: Calendar },
        { id: 'emergency', label: 'بطاقة الطوارئ', icon: FileText },
    ];

    return (
        <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 pb-20 md:pb-0 transition-colors duration-300" dir="rtl">
            {/* Header */}
            <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-soft sticky top-0 z-30 border-b border-slate-100 dark:border-slate-800 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                            <Activity size={24} />
                        </div>
                        <h1 className="text-2xl font-black text-slate-900 dark:text-white truncate">ملفي الطبي الذكي</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 border border-gray-100 dark:border-gray-700"
                            title={isDarkMode ? 'تبديل للوضع النهاري' : 'تبديل للوضع الليلي'}
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        {/* User Identity Group */}
                        <div className="flex items-center gap-4">
                            <div className="hidden md:block text-right">
                                <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{patient.name}</h2>
                                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">رقم الملف: {patient.patientId}#</p>
                            </div>

                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-black text-sm shadow-premium ring-2 ring-primary-100 dark:ring-primary-900/30">
                                {patient.name.charAt(0)}
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="hidden md:block h-8 w-px bg-gray-200 dark:bg-gray-700"></div>

                        {/* Logout Button */}
                        <button
                            onClick={handleLogout}
                            className="text-gray-400 hover:text-red-600 transition-colors p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20"
                            title="تسجيل الخروج"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Desktop Sidebar Navigation */}
                    <aside className="hidden md:flex flex-col w-72 flex-shrink-0 h-[calc(100vh-12rem)] sticky top-28 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3 rounded-card shadow-soft transition-all duration-300">
                        <nav className="flex-1 space-y-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-button transition-all duration-300 group ${activeTab === tab.id
                                        ? 'bg-primary-600 text-white font-black shadow-premium -translate-x-1 outline-none'
                                        : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary-600 dark:hover:text-primary-400 font-bold'
                                        }`}
                                >
                                    <tab.icon size={20} className={`transition-transform duration-300 group-hover:scale-110 ${activeTab === tab.id ? 'text-white' : 'text-slate-400 dark:text-slate-600 group-hover:text-primary-500'}`} />
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </nav>

                        <div className="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800">
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-4 px-6 py-4 rounded-button text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all font-bold group"
                            >
                                <LogOut size={20} className="text-red-500 transition-colors" />
                                <span>تسجيل الخروج</span>
                            </button>
                        </div>
                    </aside>

                    {/* Content Area */}
                    <main className="flex-1 md:bg-white md:dark:bg-slate-900 md:rounded-card md:shadow-soft md:border md:border-slate-100 md:dark:border-slate-800 md:p-10 min-h-[600px] transition-all duration-300 text-slate-900 dark:text-slate-100">
                        {activeTab === 'overview' && (
                            <>
                                <OverviewTab
                                    patient={patient}
                                    onEditProfile={handleEditProfile}
                                    onShowQR={() => setActiveTab('emergency')}
                                    onNavigateToMedications={() => setActiveTab('medications')}
                                    onNavigateToVitals={() => setActiveTab('vitals')}
                                    onNavigateToAppointments={() => setActiveTab('appointments')}
                                />
                                <EditProfileModal
                                    isOpen={isEditModalOpen}
                                    onClose={() => setIsEditModalOpen(false)}
                                    currentData={{
                                        name: patient.name,
                                        phone: patient.phone,
                                        email: patient.email,
                                        address: patient.address
                                    }}
                                    onSave={handleProfileUpdate}
                                />
                            </>
                        )}
                        {activeTab === 'medications' && (
                            <MedicationsTab patient={patient} onUpdate={(p) => setPatient(p)} />
                        )}
                        {activeTab === 'vitals' && (
                            <VitalsTab patient={patient} onUpdate={(p) => setPatient(p)} />
                        )}
                        {activeTab === 'appointments' && (
                            <AppointmentsTab patient={patient} onUpdate={(p) => setPatient(p)} />
                        )}
                        {activeTab === 'emergency' && (
                            <EmergencyCardTab patient={patient} />
                        )}
                    </main>
                </div>
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="md:hidden fixed bottom-4 left-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-card border border-slate-100 dark:border-slate-800 shadow-premium z-40 transition-all duration-300">
                <div className="flex justify-around items-center h-16">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all ${activeTab === tab.id ? 'text-primary-600 scale-110' : 'text-slate-400'
                                }`}
                        >
                            <tab.icon size={20} />
                            <span className="text-[10px] font-black">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
