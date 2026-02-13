import React, { useRef, useState, useEffect } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { QRCodeSVG } from 'qrcode.react';
import { User, Activity, AlertTriangle, Pill, Download, Printer, ShieldCheck, Calendar, Clock } from 'lucide-react';
import { Patient } from '../../types';
import { Button } from '../ui/Button';

interface EmergencyCardTabProps {
    patient: Patient;
}

export const EmergencyCardTab: React.FC<EmergencyCardTabProps> = ({ patient }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const healthCardRef = useRef<HTMLDivElement>(null);
    const [isOffline, setIsOffline] = useState(!navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOffline(false);
        const handleOffline = () => setIsOffline(true);
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const calculateAge = (dob: string) => {
        try {
            const birthDate = new Date(dob);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            return age;
        } catch (e) {
            return '';
        }
    };

    // Check if patient has no allergies - comprehensive check
    const allergyText = patient.allergies?.trim().toLowerCase() || '';
    const hasNoAllergies = !patient.allergies ||
        allergyText === '' ||
        allergyText === 'لا' ||
        allergyText === 'no' ||
        allergyText === 'لا يوجد' ||
        allergyText === 'none' ||
        allergyText === 'لايوجد' ||
        allergyText === 'لا توجد' ||
        allergyText === '-' ||
        allergyText === 'n/a' ||
        allergyText === 'nil';

    const chronicText = patient.chronicDiseases?.trim().toLowerCase() || '';
    const hasNoChronicDiseases = !patient.chronicDiseases ||
        chronicText === '' ||
        chronicText === 'لا' ||
        chronicText === 'no' ||
        chronicText === 'لا يوجد' ||
        chronicText === 'none';

    const handlePrint = () => {
        window.print();
    };

    const handleDownload = async (type: 'png' | 'pdf') => {
        const element = type === 'png' ? healthCardRef.current : cardRef.current;
        if (!element) return;

        // For PDF, recommend using print dialog instead
        if (type === 'pdf') {
            const usePrint = confirm(
                'للحصول على أفضل جودة للنصوص العربية في PDF، نوصي باستخدام خيار الطباعة.\n\n' +
                'اضغط "موافق" لفتح نافذة الطباعة (ثم اختر "حفظ كـ PDF")\n' +
                'أو "إلغاء" للمتابعة بالطريقة الحالية'
            );

            if (usePrint) {
                handlePrint();
                return;
            }
        }

        try {
            // Force RTL rendering by adding explicit styles before capture
            const originalStyles = new Map<HTMLElement, string>();
            const textElements = element.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div');

            textElements.forEach((el) => {
                const htmlEl = el as HTMLElement;
                originalStyles.set(htmlEl, htmlEl.style.cssText);

                // Force RTL properties
                htmlEl.style.direction = 'rtl';
                htmlEl.style.unicodeBidi = 'embed';
                htmlEl.style.textAlign = 'right';
            });

            // Wait a moment for styles to apply
            await new Promise(resolve => setTimeout(resolve, 100));

            // Options for html2canvas to ensure best quality and RTL rendering
            const canvas = await html2canvas(element, {
                scale: 3,
                backgroundColor: '#ffffff',
                logging: false,
                useCORS: true,
                allowTaint: true,
                foreignObjectRendering: false,
                imageTimeout: 0,
                removeContainer: true
            });

            // Restore original styles
            textElements.forEach((el) => {
                const htmlEl = el as HTMLElement;
                const original = originalStyles.get(htmlEl);
                if (original !== undefined) {
                    htmlEl.style.cssText = original;
                }
            });

            const imgData = canvas.toDataURL('image/png', 1.0);

            if (type === 'png') {
                const link = document.createElement('a');
                link.download = `Health-Card-${patient.name}.png`;
                link.href = imgData;
                link.click();
            } else {
                // For PDF, we create an A4 document and fit the image
                const pdf = new jsPDF({
                    orientation: 'portrait',
                    unit: 'mm',
                    format: 'a4'
                });

                const imgProps = pdf.getImageProperties(imgData);
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

                // If height exceeds A4, scale down proportionally
                const finalHeight = Math.min(pdfHeight, pdf.internal.pageSize.getHeight() - 20);
                const finalWidth = (imgProps.width * finalHeight) / imgProps.height;

                // Center the image if it's smaller than page width
                const xOffset = (pdfWidth - finalWidth) / 2;

                pdf.addImage(imgData, 'PNG', xOffset, 10, finalWidth, finalHeight, undefined, 'FAST');
                pdf.save(`Emergency-Card-${patient.name}.pdf`);
            }
        } catch (err) {
            console.error('Failed to generate card', err);
            alert('حدث خطأ أثناء تحميل البطاقة. يرجى المحاولة مرة أخرى.');
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col xl:flex-row justify-between items-center gap-6 bg-red-50/50 dark:bg-red-900/10 p-8 rounded-card border border-red-100 dark:border-red-900/20 shadow-soft">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center text-red-600 shadow-premium shrink-0 ring-4 ring-red-50 dark:ring-red-900/20">
                        <AlertTriangle className="w-8 h-8" />
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-xl font-black text-red-900 dark:text-red-100 uppercase tracking-tight">بطاقة الطوارئ الطبية</h3>
                            {isOffline && (
                                <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-[9px] px-3 py-1 rounded-full border border-amber-200 dark:border-amber-900/20 font-black uppercase tracking-widest">متاح بدون اتصال</span>
                            )}
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 font-bold text-sm leading-relaxed">تحتوي هذه البطاقة على معلومات حيوية منقذة للحياة. ينصح بحفظها دائماً في متناول اليد.</p>
                    </div>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                    <Button variant="outline" size="lg" className="h-12 border-slate-200 dark:border-slate-800 font-black shadow-soft" onClick={() => handleDownload('png')}>
                        <Download className="w-5 h-5 ml-2" /> البطاقة الرقمية (PNG)
                    </Button>
                    <Button variant="outline" size="lg" className="h-12 border-slate-200 dark:border-slate-800 font-black shadow-soft" onClick={() => handleDownload('pdf')}>
                        <Download className="w-5 h-5 ml-2" /> مستند PDF
                    </Button>
                    <Button variant="primary" size="lg" className="h-12 font-black shadow-premium" onClick={() => window.print()}>
                        <Printer className="w-5 h-5 ml-2" /> طباعة البطاقة
                    </Button>
                </div>
            </div>

            <div className="flex justify-center overflow-auto p-4 bg-gray-100 rounded-xl border border-gray-200">
                {/* The Card Itself */}
                <div
                    ref={cardRef}
                    className="bg-white w-[600px] min-h-[400px] shadow-2xl rounded-xl overflow-hidden relative print:shadow-none print:w-full"
                    id="emergency-card"
                    dir="rtl"
                    style={{ unicodeBidi: 'plaintext' }}
                >
                    {/* Header */}
                    <div className="bg-red-600 text-white p-6 flex justify-between items-center">
                        <h2 className="text-3xl font-black tracking-tight">بطاقة طوارئ</h2>
                        <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                            <Activity className="w-8 h-8 text-white" />
                        </div>
                    </div>

                    <div className="p-10 grid grid-cols-12 gap-10 bg-white">
                        {/* Left Column (QR Only) */}
                        <div className="col-span-4 flex flex-col items-center justify-center text-center space-y-8 border-l border-slate-100 pl-10 h-full">
                            <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-premium group/qr transition-transform duration-500 hover:scale-105">
                                <QRCodeSVG value={`https://medicare.app/scan/${patient.patientId}`} size={160} />
                            </div>
                            <div className="space-y-2">
                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">الملف الطبي الذكي</p>
                                <div className="px-4 py-1.5 bg-slate-50 rounded-full font-mono text-xs text-slate-600 tracking-widest border border-slate-100">#{patient.patientId}</div>
                            </div>
                        </div>

                        {/* Right Column (Info) */}
                        <div className="col-span-8 space-y-8">
                            <div className="flex items-center gap-6">
                                <div className="w-24 h-24 bg-slate-50 rounded-3xl overflow-hidden border-4 border-white shrink-0 shadow-premium relative group">
                                    {patient.profilePhoto ? (
                                        <img src={patient.profilePhoto} alt={patient.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <img
                                            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop"
                                            alt={patient.name}
                                            className="w-full h-full object-cover"
                                        />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h1 className="text-3xl font-black text-slate-900 mb-2 leading-tight tracking-tight whitespace-normal break-words">{patient.name}</h1>
                                    <div className="flex items-center gap-4 text-slate-500 font-bold text-sm">
                                        <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 opacity-40" /> {patient.dateOfBirth}</span>
                                        <span className="px-3 py-0.5 bg-primary-50 text-primary-600 rounded-full text-[10px] font-black">{calculateAge(patient.dateOfBirth)} سنة</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="bg-red-50/50 p-6 rounded-3xl border border-red-100 text-center shadow-soft relative overflow-hidden group">
                                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-red-600/5 rounded-full scale-150 group-hover:scale-[2] transition-transform duration-700"></div>
                                    <p className="text-[10px] font-black text-red-800 uppercase tracking-widest mb-1 opacity-60">فصيلة الدم</p>
                                    <p className="text-[8px] font-bold text-red-400 uppercase tracking-widest mb-2 opacity-50">Blood Type</p>
                                    <p className="text-6xl font-black text-red-600 drop-shadow-sm" dir="ltr">{patient.bloodType}</p>
                                </div>
                                <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 shadow-soft">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">جهة اتصال الطوارئ</p>
                                    <p className="font-black text-slate-900 text-lg mb-1 whitespace-normal break-words leading-tight">
                                        {patient.emergencyContact.name}
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] bg-white text-slate-500 px-2 py-0.5 rounded-lg border border-slate-100 font-black tracking-tighter">
                                            {patient.emergencyContact.relationship || 'قريب'}
                                        </span>
                                        <p className="font-black text-primary-600 font-mono text-sm tracking-wider">{patient.emergencyContact.phone}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-white/50 p-5 rounded-3xl border border-slate-100">
                                    <h4 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-3 ${hasNoChronicDiseases ? 'text-emerald-500' : 'text-slate-400'}`} dir="rtl">
                                        {hasNoChronicDiseases ? 'الصحة العامة ممتاز' : 'الأمراض المزمنة'}
                                    </h4>
                                    <div className="flex items-start gap-3">
                                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${hasNoChronicDiseases ? 'bg-emerald-50 text-emerald-500' : 'bg-red-50 text-red-500'}`}>
                                            {hasNoChronicDiseases ? <ShieldCheck className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                                        </div>
                                        <p className={`${hasNoChronicDiseases ? 'text-emerald-700 font-black' : 'text-slate-700 font-bold'} text-sm leading-relaxed`} style={{ direction: 'rtl' }}>
                                            {patient.chronicDiseases || 'لا يوجد أمراض مزمنة مسجلة'}
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white/50 p-6 rounded-3xl border border-slate-100">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4" dir="rtl">الأدوية الحالية</h4>
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center shrink-0 mt-0.5">
                                            <Pill className="w-5 h-5" />
                                        </div>
                                        <div className="flex flex-wrap gap-2 w-full" dir="rtl">
                                            {patient.medications.length > 0
                                                ? [...new Set(patient.medications.map(m => m.name))].map((med, idx) => (
                                                    <span key={idx} className="bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1 rounded-full text-xs font-black shadow-sm capitalize">
                                                        {med}
                                                    </span>
                                                ))
                                                : <span className="text-slate-500 font-bold text-sm">لا يتناول أدوية حالياً</span>}
                                        </div>
                                    </div>
                                </div>

                                {hasNoAllergies ? (
                                    <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-3xl flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                                            <ShieldCheck className="w-5 h-5" />
                                        </div>
                                        <p className="text-emerald-800 font-black text-sm uppercase tracking-tight">لا توجد حساسية معروفة</p>
                                    </div>
                                ) : (
                                    <div className="bg-red-50 border border-red-100 p-4 rounded-3xl flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0 shadow-sm animate-pulse">
                                            <AlertTriangle className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-black text-red-400 uppercase tracking-widest leading-none mb-1">تنبيه حساسية</p>
                                            <p className="text-red-900 font-black text-sm">{patient.allergies}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {!hasNoAllergies && (
                        <div className="p-4 bg-red-600 text-white text-center text-[10px] font-black uppercase tracking-[0.5em] z-10">
                            ⚠️ تـنـبـيـه حـسـاسـيـة خـطـيـرة ⚠️
                        </div>
                    )}
                    <div className="px-10 py-4 flex justify-between items-center bg-slate-50 border-t border-slate-100">
                        <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest opacity-60">WATHQQ SYSTEMS PORTAL • {new Date().getFullYear()}</p>
                        <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest">في حالة الطوارئ امسح الرمز أعلاه</p>
                    </div>
                </div>
            </div>

            {/* Hidden Digital Health Card Template (Credit Card Style) */}
            <div className="fixed -left-[2000px] top-0">
                <div
                    ref={healthCardRef}
                    className="w-[800px] h-[500px] bg-gradient-to-br from-white via-blue-50 to-primary-50 rounded-[30px] p-10 flex flex-col justify-between border border-primary-100 relative overflow-hidden shadow-2xl"
                    style={{ direction: 'rtl' }}
                >
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full -mr-32 -mt-32"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-500/5 rounded-full -ml-24 -mb-24"></div>

                    {/* Header */}
                    <div className="flex justify-between items-center relative z-10">
                        <h2 className="text-2xl font-black text-primary-900 border-r-4 border-primary-500 pr-4">بطاقة المريض الرقمية</h2>
                        <div className="flex items-center gap-2">
                            <Activity className="w-10 h-10 text-primary-600" />
                            <span className="text-xl font-bold text-gray-900">صحتي</span>
                        </div>
                    </div>

                    {/* Patient Info Header */}
                    <div className="mt-8 relative z-10 flex items-center gap-8">
                        <div className="w-28 h-28 bg-white rounded-3xl overflow-hidden border-4 border-primary-200 shadow-xl shrink-0">
                            {patient.profilePhoto ? (
                                <img src={patient.profilePhoto} alt={patient.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-300">
                                    <User className="w-14 h-14" />
                                </div>
                            )}
                        </div>
                        <div>
                            <h1 className="text-5xl font-black text-gray-900 mb-2">{patient.name}</h1>
                            <p className="text-2xl font-mono text-primary-600 font-bold tracking-wider">FILE ID: {patient.patientId}</p>
                        </div>
                    </div>

                    {/* Central QR Code */}
                    <div className="flex justify-center items-center flex-1 relative z-10">
                        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
                            <QRCodeSVG
                                value={`https://medicare.app/scan/${patient.patientId}`}
                                size={180}
                                level="H"
                            />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-6 text-center border-t border-primary-100 pt-4 relative z-10">
                        <p className="text-primary-800 font-medium">امسح الرمز للوصول لملفك الطبي</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
