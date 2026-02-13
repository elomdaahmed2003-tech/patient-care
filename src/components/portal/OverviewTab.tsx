import { User, Phone, Mail, MapPin, Calendar, Activity, Pill, AlertTriangle, Download, QrCode, Pencil, ShieldCheck, ArrowLeft, Stethoscope, Lightbulb } from 'lucide-react';
import { Patient } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { calculateAdherence } from '../../utils/health';

interface OverviewTabProps {
    patient: Patient;
    onEditProfile: () => void;
    onShowQR: () => void;
    onNavigateToMedications: () => void;
    onNavigateToVitals: () => void;
    onNavigateToAppointments: () => void;
}

export const OverviewTab = ({
    patient,
    onEditProfile,
    onShowQR,
    onNavigateToMedications,
    onNavigateToVitals,
    onNavigateToAppointments
}: OverviewTabProps) => {
    const allergyText = patient.allergies?.trim().toLowerCase() || '';
    const hasNoAllergies = !patient.allergies ||
        allergyText === '' ||
        allergyText === 'لا' ||
        allergyText === 'no' ||
        allergyText === 'none' ||
        allergyText === 'لا يوجد' ||
        allergyText === 'لايوجد';

    // Premium UI Styling Tokens
    const badgeClass = "inline-flex items-center px-4 py-1.5 rounded-full text-xs font-black shadow-sm border transition-all duration-300";
    const cardHoverClass = "hover:translate-y-[-6px] hover:shadow-premium transition-all duration-300 cursor-pointer group active:scale-[0.98]";

    // Dynamic Vitals Styling Logic
    const latestVitals = patient.vitalSigns && patient.vitalSigns.length > 0 ? patient.vitalSigns[0] : null;
    let vitalsTheme = "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-700";
    let vitalsIconColor = "text-slate-400";
    let vitalsTitleColor = "text-slate-900";
    let vitalsValueColor = "text-slate-800";
    let vitalsSubColor = "text-slate-500";

    if (latestVitals) {
        const isHighBP = latestVitals.bloodPressure.systolic > 140 || latestVitals.bloodPressure.diastolic > 90;
        const isHighSugar = latestVitals.glucose && latestVitals.glucose > 200;
        const isHighTemp = latestVitals.temperature && latestVitals.temperature > 38;

        if (isHighBP || isHighSugar || isHighTemp) {
            vitalsTheme = "bg-red-50 border-red-100 text-red-700";
            vitalsIconColor = "text-red-500";
            vitalsTitleColor = "text-red-900";
            vitalsValueColor = "text-red-800";
            vitalsSubColor = "text-red-600";
        } else {
            vitalsTheme = "bg-emerald-50 border-emerald-100 text-emerald-700";
            vitalsIconColor = "text-emerald-500";
            vitalsTitleColor = "text-emerald-900";
            vitalsValueColor = "text-emerald-800";
            vitalsSubColor = "text-emerald-600";
        }
    }

    const commitmentScore = calculateAdherence(patient, 0);
    const scoreColor = commitmentScore > 80 ? 'text-emerald-500' : commitmentScore < 50 ? 'text-amber-500' : 'text-blue-500';

    // Smart Health Tips Logic
    const getHealthTip = () => {
        if (!latestVitals) return {
            text: "ابدأ بتسجيل مؤشراتك الحيوية اليوم للحصول على نصائح مخصصة لحالتك الصحية.",
            color: "bg-blue-50 border-blue-100 text-blue-700",
            icon: "text-blue-500"
        };

        const isHighBP = latestVitals.bloodPressure.systolic > 140 || latestVitals.bloodPressure.diastolic > 90;
        const isHighSugar = latestVitals.glucose && latestVitals.glucose > 200;
        const isHighTemp = latestVitals.temperature && latestVitals.temperature > 38;

        if (isHighBP) return {
            text: "نصيحة: قلل من الموالح واسترح قليلاً لخفض ضغط الدم المرتفع.",
            color: "bg-amber-50 border-amber-100 text-amber-700",
            icon: "text-amber-500"
        };
        if (isHighSugar) return {
            text: "نصيحة: اشرب الكثير من الماء وحاول المشي لمدة 10 دقائق لتنظيم مستوى السكر.",
            color: "bg-amber-50 border-amber-100 text-amber-700",
            icon: "text-amber-500"
        };
        if (isHighTemp) return {
            text: "نصيحة: اشرب سوائل باردة واستشر طبيبك إذا استمر الارتفاع في درجة الحرارة.",
            color: "bg-amber-50 border-amber-100 text-amber-700",
            icon: "text-amber-500"
        };

        return {
            text: "ممتاز! علاماتك الحيوية طبيعية. استمر في نمط حياتك الصحي 💚",
            color: "bg-emerald-50 border-emerald-100 text-emerald-700",
            icon: "text-emerald-500"
        };
    };

    const healthTip = getHealthTip();

    return (
        <div className="space-y-6">
            {/* Smart Health Tip Card */}
            <div className={`${healthTip.color} dark:bg-opacity-10 border p-6 rounded-card flex items-center gap-5 shadow-soft animate-in fade-in slide-in-from-top-4 duration-500`}>
                <div className={`p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-premium ${healthTip.icon} ring-4 ring-white/50 dark:ring-slate-800/50`}>
                    <Lightbulb className="w-6 h-6" />
                </div>
                <div className="flex-1">
                    <h4 className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1 dark:text-slate-300">نصيحة اليوم الذكية</h4>
                    <p className="text-base font-black leading-snug dark:text-slate-100">{healthTip.text}</p>
                </div>
            </div>
            {/* Personal Info Card */}
            <Card
                className="shadow-soft border-slate-100 dark:border-slate-800"
                title="الملف الشخصي"
                headerAction={
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onEditProfile}
                        className="text-slate-400 dark:text-slate-500 border border-slate-100 dark:border-slate-800 px-4 hover:text-primary-600 hover:border-primary-100 hover:bg-primary-50/50 dark:hover:bg-primary-900/20 transition-all duration-300 rounded-full"
                    >
                        <Pencil className="w-3.5 h-3.5 ml-1.5" />
                        <span className="font-black text-[10px] uppercase tracking-wider">تعديل الملف</span>
                    </Button>
                }
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-2">
                    <div className="flex items-start gap-4">
                        <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 transition-colors duration-300">
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">الاسم الكامل</p>
                            <p className="font-bold text-gray-900 dark:text-white leading-tight">{patient.name}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="p-2.5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600 dark:text-emerald-400 transition-colors duration-300">
                            <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">تاريخ الميلاد</p>
                            <p className="font-bold text-gray-900 dark:text-white leading-tight">{patient.dateOfBirth}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-5">
                        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-2xl text-red-600 dark:text-red-400 transition-all shadow-sm">
                            <Activity className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">فصيلة الدم</p>
                            <div className="flex items-center gap-3">
                                <span dir="ltr" className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center text-sm font-black shadow-premium ring-4 ring-red-50 dark:ring-red-900/10">
                                    {patient.bloodType}
                                </span>
                                <span className="text-[10px] font-black text-red-600/80 dark:text-red-400 px-2 py-0.5 bg-red-50 dark:bg-red-900/20 rounded-lg">حرج طبياً</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="p-2.5 bg-amber-50 dark:bg-amber-900/20 rounded-xl text-amber-600 dark:text-amber-400 transition-colors duration-300">
                            <Phone className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">رقم الهاتف</p>
                            <p className="font-bold text-gray-900 dark:text-white leading-tight" dir="ltr">{patient.phone}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl text-indigo-600 dark:text-indigo-400 transition-colors duration-300">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">البريد الإلكتروني</p>
                            <p className="font-bold text-gray-900 dark:text-white leading-tight truncate max-w-[180px]">{patient.email || '—'}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="p-2.5 bg-rose-50 dark:bg-rose-900/20 rounded-xl text-rose-600 dark:text-rose-400 transition-colors duration-300">
                            <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">العنوان</p>
                            <p className="font-bold text-gray-900 dark:text-white leading-tight truncate max-w-[180px]">{patient.address || 'غير محدد'}</p>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                <Card className={hasNoAllergies ? "bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800 shadow-soft" : "bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-800 shadow-soft"}>
                    <div className="flex items-center gap-2 mb-3">
                        {hasNoAllergies ? (
                            <ShieldCheck className="text-emerald-600 dark:text-emerald-400 w-6 h-6" />
                        ) : (
                            <AlertTriangle className="text-red-600 dark:text-red-400 w-6 h-6" />
                        )}
                        <h3 className={`font-black tracking-tight ${hasNoAllergies ? 'text-emerald-900 dark:text-emerald-100' : 'text-red-900 dark:text-red-100'}`}>الحساسية</h3>
                    </div>
                    <div className={`${badgeClass} ${hasNoAllergies ? 'bg-white/90 dark:bg-slate-800/80 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-700' : 'bg-white/90 dark:bg-slate-800/80 text-red-700 dark:text-red-400 border-red-200 dark:border-red-700'}`}>
                        {patient.allergies || 'لا يوجد حساسيات معروفة'}
                    </div>
                </Card>

                <Card className="bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800">
                    <div className="flex items-center gap-2 mb-2">
                        <Activity className="text-blue-600 dark:text-blue-400 w-5 h-5" />
                        <h3 className="font-bold text-blue-900 dark:text-blue-100">الأمراض المزمنة</h3>
                    </div>
                    <div className={`${badgeClass} bg-white/80 dark:bg-gray-800/80 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-700`}>
                        {patient.chronicDiseases || 'لا يوجد أمراض مزمنة مسجلة'}
                    </div>
                </Card>

                <Card
                    className={`bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800 shadow-soft ${cardHoverClass}`}
                    onClick={onNavigateToMedications}
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Pill className="text-emerald-600 dark:text-emerald-400 w-6 h-6 group-hover:rotate-12 transition-transform" />
                            <h3 className="font-black tracking-tight text-emerald-900 dark:text-emerald-100">الأدوية الحالية</h3>
                        </div>
                        {patient.medications.length > 0 && (
                            <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-2.5 py-1.5 rounded-xl border border-emerald-100/50 dark:border-emerald-700/50 shadow-soft">
                                <span className="text-[9px] font-black text-emerald-700 dark:text-emerald-400 uppercase leading-none">التزامك</span>
                                <div className="relative w-9 h-9">
                                    <svg className="w-9 h-9 transform -rotate-90">
                                        <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-emerald-100 dark:text-emerald-900/40" />
                                        <circle
                                            cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="4" fill="transparent"
                                            strokeDasharray={94.2} strokeDashoffset={94.2 * (1 - commitmentScore / 100)}
                                            strokeLinecap="round" className={`${scoreColor} transition-all duration-700`}
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-slate-800 dark:text-slate-200">
                                        %{commitmentScore}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <p className="text-emerald-700 dark:text-emerald-400 text-sm leading-relaxed font-medium">
                        {patient.medications.length > 0
                            ? [...new Set(patient.medications.map(m => m.name))].join(', ')
                            : 'لا يوجد أدوية مضافة حالياً'}
                    </p>
                    <div className="flex justify-end mt-2">
                        <ArrowLeft className="w-4 h-4 text-emerald-400 dark:text-emerald-500 opacity-20 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0" />
                    </div>
                </Card>

                {/* Interactive Vitals Card */}
                <Card
                    className={`${vitalsTheme} dark:bg-opacity-10 ${cardHoverClass} border dark:border-gray-800`}
                    onClick={onNavigateToVitals}
                >
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <Activity className={`${vitalsIconColor} w-5 h-5 group-hover:animate-pulse`} />
                            <h3 className={`font-bold ${vitalsTitleColor} dark:text-gray-100`}>أحدث العلامات الحيوية</h3>
                        </div>
                        <ArrowLeft className={`w-4 h-4 ${vitalsIconColor} opacity-20 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0`} />
                    </div>
                    {latestVitals ? (
                        <div className="space-y-1">
                            <p className={`${vitalsValueColor} dark:text-white font-black text-xl`}>
                                {latestVitals.bloodPressure.systolic}/{latestVitals.bloodPressure.diastolic}
                                <span className="text-[10px] font-normal mr-1 opacity-70">mmHg</span>
                            </p>
                            <p className={`${vitalsSubColor} dark:text-gray-400 text-[11px] font-bold`}>{latestVitals.date.split('T')[0]}</p>
                        </div>
                    ) : (
                        <p className={`${vitalsSubColor} dark:text-gray-400 text-sm font-medium`}>لم يتم تسجيل قياسات مؤخراً</p>
                    )}
                </Card>

                {/* Interactive Appointments Card */}
                <Card
                    className={`bg-purple-50 dark:bg-purple-900/10 border-purple-100 dark:border-purple-800 ${cardHoverClass}`}
                    onClick={onNavigateToAppointments}
                >
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <Calendar className="text-purple-600 dark:text-purple-400 w-5 h-5" />
                            <h3 className="font-bold text-purple-900 dark:text-purple-100">المواعيد القادمة</h3>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-purple-400 opacity-20 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0" />
                    </div>
                    {patient.appointments.length > 0 ? (
                        <div className="space-y-1">
                            <p className="text-purple-800 dark:text-purple-300 font-bold text-sm truncate bg-white/50 dark:bg-gray-800/50 px-2 py-0.5 rounded border border-purple-100 dark:border-purple-800">
                                {patient.appointments[0].type}
                            </p>
                            <p className="text-purple-600 dark:text-purple-400 text-[11px] font-bold mt-1">
                                {patient.appointments[0].preferredDate} | {patient.appointments[0].preferredTimeSlot}
                            </p>
                        </div>
                    ) : (
                        <p className="text-purple-700 dark:text-purple-400 text-sm font-medium">لا يوجد مواعيد مجدولة</p>
                    )}
                </Card>
            </div>

            {/* Recent Visits / Timeline */}
            <Card title="سجل الزيارات الطبية">
                {patient.visits.length > 0 ? (
                    <div className="relative border-r border-gray-200 dark:border-gray-800 mr-3 space-y-8">
                        {patient.visits.map((visit) => (
                            <div key={visit.id} className="relative mr-6 pb-6">
                                <span className="absolute top-0 -right-[31px] w-4 h-4 rounded-full bg-primary-500 border-2 border-white dark:border-[#1e293b] ring-2 ring-primary-100 dark:ring-primary-900/20" />
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                                    <h4 className="text-base font-bold text-gray-900 dark:text-white">{visit.diagnosis}</h4>
                                    <time className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded transition-colors duration-300">{visit.date}</time>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 mb-2">{visit.chiefComplaint}</p>
                                {visit.prescription.length > 0 && (
                                    <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg text-sm border border-gray-100 dark:border-gray-800 transition-colors duration-300">
                                        <span className="font-semibold block mb-1 dark:text-gray-200">الوصفة الطبية:</span>
                                        <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                                            {visit.prescription.map((med, idx) => (
                                                <li key={idx}>{med}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 flex flex-col items-center justify-center opacity-40">
                        <Stethoscope className="w-16 h-16 mb-4 text-gray-300 dark:text-gray-600" />
                        <p className="text-gray-500 dark:text-gray-400 font-medium">لا يوجد زيارات طبية سابقة</p>
                    </div>
                )}
            </Card>

            <div className="flex flex-wrap gap-4">
                <Button variant="outline" onClick={() => window.print()} className="flex-1 sm:flex-none">
                    <Download className="ml-2 w-4 h-4" />
                    تحميل التقرير الطبي الكامل
                </Button>
                <Button onClick={onShowQR} className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all hover:scale-[1.02]">
                    <QrCode className="ml-2 w-4 h-4" />
                    عرض رمز QR الخاص بي
                </Button>
            </div>
        </div>
    );
};
