import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Camera, FileText, Lock, RefreshCw, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { getPatientByPatientId } from '../utils/storage';

export const ScanPage = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'camera' | 'manual'>('manual');
    const [patientId, setPatientId] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const handleManualSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!patientId.trim()) {
            setError('الرجاء إدخال رقم الملف');
            return;
        }

        setIsLoading(true);
        setError('');

        // Simulate processing and validation
        setTimeout(() => {
            const patient = getPatientByPatientId(patientId);
            if (patient) {
                setSuccess(true);
                setTimeout(() => {
                    navigate(`/patient-portal/${patient.patientId}`);
                }, 600);
            } else {
                setError('رقم الملف غير صحيح. الرجاء المحاولة مرة أخرى');
                setIsLoading(false);
            }
        }, 1200);
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 overflow-x-hidden py-12 transition-colors duration-300">
            <div className="w-full max-w-[480px] px-6">
                {/* Header Text */}
                <div className="text-center mb-10 space-y-3">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">تسجيل الدخول (جديد)</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-sm mx-auto leading-relaxed">
                        امسح رمز QR أو أدخل رقم الملف للوصول لسجلك الطبي
                    </p>
                </div>

                {/* Main Card */}
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-premium border border-slate-100 dark:border-slate-800 overflow-hidden mb-8 transition-all duration-300 relative group">
                    {/* Decorative Gradient Effect */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-primary-400 to-primary-600"></div>

                    {/* Tab Navigation */}
                    <div className="flex p-2 gap-2 bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800" role="tablist">
                        <button
                            role="tab"
                            aria-selected={activeTab === 'manual'}
                            className={`flex-1 py-3 text-sm font-black rounded-xl transition-all duration-300 ${activeTab === 'manual'
                                ? 'bg-white dark:bg-slate-800 text-primary-600 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700'
                                : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 hover:text-slate-700 dark:hover:text-slate-200'
                                }`}
                            onClick={() => setActiveTab('manual')}
                        >
                            إدخال يدوي
                        </button>
                        <button
                            role="tab"
                            aria-selected={activeTab === 'camera'}
                            className={`flex-1 py-3 text-sm font-black rounded-xl transition-all duration-300 ${activeTab === 'camera'
                                ? 'bg-white dark:bg-slate-800 text-primary-600 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700'
                                : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 hover:text-slate-700 dark:hover:text-slate-200'
                                }`}
                            onClick={() => setActiveTab('camera')}
                        >
                            مسح QR
                        </button>
                    </div>

                    <div className="p-8 sm:p-10">
                        {activeTab === 'camera' ? (
                            <div className="space-y-8 text-center animate-in fade-in zoom-in duration-300">
                                <div className="relative mx-auto aspect-square w-full max-w-[280px] bg-slate-900 rounded-3xl overflow-hidden group shadow-2xl ring-4 ring-slate-100 dark:ring-slate-800">
                                    {/* Scanner Frame */}
                                    <div className="absolute inset-0 border-[3px] border-white/20 m-8 rounded-2xl z-20"></div>

                                    {/* Corner Brackets */}
                                    <div className="absolute top-6 left-6 w-12 h-12 border-t-[4px] border-l-[4px] border-primary-500 rounded-tl-xl z-20"></div>
                                    <div className="absolute top-6 right-6 w-12 h-12 border-t-[4px] border-r-[4px] border-primary-500 rounded-tr-xl z-20"></div>
                                    <div className="absolute bottom-6 left-6 w-12 h-12 border-b-[4px] border-l-[4px] border-primary-500 rounded-bl-xl z-20"></div>
                                    <div className="absolute bottom-6 right-6 w-12 h-12 border-b-[4px] border-r-[4px] border-primary-500 rounded-br-xl z-20"></div>

                                    {/* Scanning Line */}
                                    <div className="absolute inset-x-8 h-[2px] bg-primary-400 shadow-[0_0_20px_rgba(56,189,248,0.8)] animate-scan z-30"></div>

                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white/40 z-10 bg-slate-950/50 backdrop-blur-sm">
                                        <Camera className="w-16 h-16 mb-4 opacity-50" />
                                        <p className="text-xs font-black uppercase tracking-[0.2em]">جاري تشغيل الكاميرا...</p>
                                    </div>

                                    {/* Controls */}
                                    <div className="absolute top-4 right-4 flex gap-2 z-40">
                                        <button className="p-2.5 bg-slate-900/60 hover:bg-primary-600 rounded-full text-white backdrop-blur-md transition-all duration-300 border border-white/10">
                                            <RefreshCw className="w-4 h-4" />
                                        </button>
                                        <button className="p-2.5 bg-slate-900/60 hover:bg-amber-500 rounded-full text-white backdrop-blur-md transition-all duration-300 border border-white/10">
                                            <Zap className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-xl font-black text-slate-900 dark:text-white leading-tight">وجّه الكاميرا نحو الرمز</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-[280px] mx-auto">
                                        سيتم المسح تلقائياً عند اكتشاف الرمز. تأكد من توفر إضاءة جيدة.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleManualSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="space-y-4">
                                    <Input
                                        id="patientId"
                                        label="رقم ملف المريض"
                                        placeholder="مثال: 24527891"
                                        value={patientId}
                                        onChange={(e) => {
                                            setPatientId(e.target.value);
                                            setError('');
                                            setSuccess(false);
                                        }}
                                        error={error || undefined}
                                        success={success}
                                        rightIcon={<FileText className="w-5 h-5" />}
                                        helperText="ستجد الرقم أسفل رمز QR في بطاقتك"
                                        autoFocus
                                        className="text-lg h-14 font-sans tracking-widest"
                                    />

                                    <div className="flex justify-between items-center px-1">
                                        <label className="flex items-center gap-3 cursor-pointer group select-none">
                                            <div className="relative">
                                                <input
                                                    type="checkbox"
                                                    className="peer sr-only"
                                                    checked={rememberMe}
                                                    onChange={(e) => setRememberMe(e.target.checked)}
                                                />
                                                <div className={`w-5 h-5 rounded-lg border-2 transition-all duration-300 flex items-center justify-center ${rememberMe
                                                    ? 'bg-primary-600 border-primary-600 scale-110'
                                                    : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 group-hover:border-primary-400'
                                                    }`}>
                                                    <CheckIcon className={`w-3 h-3 text-white transition-transform duration-200 ${rememberMe ? 'scale-100' : 'scale-0'}`} />
                                                </div>
                                            </div>
                                            <span className="text-sm text-slate-600 dark:text-slate-300 font-bold group-hover:text-primary-600 transition-colors">تذكرني على هذا الجهاز</span>
                                        </label>

                                        <Link to="/contact" className="text-sm text-primary-600 hover:text-primary-700 font-black hover:underline underline-offset-4 transition-all">
                                            نسيت رقم الملف؟
                                        </Link>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full h-14 text-lg font-black shadow-premium hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
                                        isLoading={isLoading}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? 'جاري التحقق...' : 'دخول للملف الطبي'}
                                    </Button>

                                    <div className="flex items-center justify-center gap-2 text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/50 py-3 rounded-xl border border-slate-100 dark:border-slate-800/50">
                                        <Lock className="w-4 h-4" />
                                        <span className="text-xs font-bold">بياناتك مشفرة ومحمية بالكامل end-to-end</span>
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>

                <div className="text-center pb-20">
                    <p className="text-slate-500 dark:text-slate-400 text-base font-medium">
                        ليس لديك ملف طبي؟ <Link to="/register" className="text-primary-600 font-black hover:underline underline-offset-4 hover:text-primary-700 transition-colors">سجل مريض جديد</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

const CheckIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M1 5L4.5 8.5L11 1.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
