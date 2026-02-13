import React, { useState, useEffect } from 'react';
import { Plus, Pill, Check, Trash2, ChevronLeft, ChevronRight, RotateCcw, Bell, BellOff, X } from 'lucide-react';
import { Patient, Medication } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { updatePatient } from '../../utils/storage';
import { calculateAdherence } from '../../utils/health';

interface MedicationsTabProps {
    patient: Patient;
    onUpdate: (patient: Patient) => void;
}

export const MedicationsTab: React.FC<MedicationsTabProps> = ({ patient, onUpdate }) => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [notificationsEnabled, setNotificationsEnabled] = useState(Notification.permission === 'granted');
    const [lastNotifiedTime, setLastNotifiedTime] = useState('');
    const [medToDelete, setMedToDelete] = useState<Medication | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [newMed, setNewMed] = useState<Partial<Medication>>({
        name: '',
        dosage: '',
        timesPerDay: 1,
        times: ['08:00'],
        instruction: 'لا يوجد تفضيل',
        isChronic: false,
        durationDays: 7,
        startDate: new Date().toISOString().split('T')[0]
    });

    // Request Notification Permission
    const requestNotificationPermission = async () => {
        if (!('Notification' in window)) {
            alert('هذا المتصفح لا يدعم التنبيهات');
            return;
        }

        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
            setNotificationsEnabled(true);
            new Notification('تفعيل التنبيهات', {
                body: 'سيتم تنبيهك بمواعيد الأدوية',
                icon: '/vite.svg'
            });
        } else {
            setNotificationsEnabled(false);
        }
    };

    const toggleNotifications = () => {
        if (notificationsEnabled) {
            setNotificationsEnabled(false);
        } else {
            requestNotificationPermission();
        }
    };

    // Test Notification
    const sendTestNotification = () => {
        if (!notificationsEnabled) {
            alert('يرجى تفعيل التنبيهات أولاً بالضغط على الجرس');
            return;
        }
        new Notification('تجربة التنبيه', {
            body: 'هذا مثال لتنبيه موعد الدواء. يعمل بنجاح!',
            icon: '/vite.svg'
        });
    };

    // Notification Check Logic
    useEffect(() => {
        if (!notificationsEnabled) return;

        const checkInterval = setInterval(() => {
            const now = new Date();
            const currentTime = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

            if (currentTime === lastNotifiedTime) return;

            const medsToday = getActiveMedicationsForDate(now);

            medsToday.forEach(med => {
                med.times.forEach(time => {
                    if (time === currentTime) {
                        const alreadyTaken = isTakenOnDate(med, time, now);
                        if (!alreadyTaken) {
                            new Notification('تنبيه بموعد الدواء 💊', {
                                body: `حان الآن موعد: ${med.name} - ${med.dosage}. التعليمات: ${med.instruction || 'لا يوجد'}`,
                                icon: '/vite.svg',
                                badge: '/vite.svg'
                            });
                        }
                    }
                });
            });

            setLastNotifiedTime(currentTime);
        }, 30000); // Check every 30 seconds

        return () => clearInterval(checkInterval);
    }, [notificationsEnabled, patient.medications, lastNotifiedTime]);

    const isToday = (date: Date) => {
        const today = new Date();
        return date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear();
    };

    const formatDate = (date: Date) => {
        return date.toISOString().split('T')[0];
    };

    const handlePrevDay = () => {
        const prev = new Date(selectedDate);
        prev.setDate(prev.getDate() - 1);
        setSelectedDate(prev);
    };

    const handleNextDay = () => {
        const next = new Date(selectedDate);
        next.setDate(next.getDate() + 1);
        setSelectedDate(next);
    };

    const handleGoToToday = () => {
        setSelectedDate(new Date());
    };

    const isFutureDate = (date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const checkDate = new Date(date);
        checkDate.setHours(0, 0, 0, 0);
        return checkDate.getTime() > today.getTime();
    };

    const isFuture = isFutureDate(selectedDate);

    const handleAddMedication = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMed.name || !newMed.dosage) return;

        const medication: Medication = {
            id: crypto.randomUUID(),
            name: newMed.name,
            dosage: newMed.dosage,
            timesPerDay: newMed.timesPerDay || 1,
            times: newMed.times || ['08:00'],
            instruction: (newMed.instruction as any) || 'لا يوجد تفضيل',
            isChronic: !!newMed.isChronic,
            durationDays: newMed.durationDays,
            startDate: newMed.startDate || new Date().toISOString(),
            takenLog: [],
            notes: newMed.notes,
            endDate: newMed.endDate
        };

        const updatedPatient = {
            ...patient,
            medications: [...patient.medications, medication]
        };

        updatePatient(updatedPatient);
        onUpdate(updatedPatient);
        setIsAddModalOpen(false);
        setNewMed({ name: '', dosage: '', timesPerDay: 1, times: ['08:00'], startDate: new Date().toISOString().split('T')[0] });
        setToastMessage('تم حفظ الدواء بنجاح ✓');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const handleTimesPerDayChange = (count: number) => {
        const times = Array(count).fill('08:00');
        // basic default times
        if (count >= 2) times[1] = '20:00';
        if (count >= 3) { times[1] = '14:00'; times[2] = '20:00'; }

        setNewMed({ ...newMed, timesPerDay: count, times });
    };

    const handleTimeChange = (index: number, value: string) => {
        const times = [...(newMed.times || [])];
        times[index] = value;
        setNewMed({ ...newMed, times });
    };

    const confirmDelete = () => {
        if (!medToDelete) return;
        const updatedPatient = {
            ...patient,
            medications: patient.medications.filter(m => m.id !== medToDelete.id)
        };
        updatePatient(updatedPatient);
        onUpdate(updatedPatient);
        setIsDeleteModalOpen(false);
        setMedToDelete(null);
        setToastMessage('تم حذف الدواء بنجاح');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const handleDeleteClick = (med: Medication) => {
        setMedToDelete(med);
        setIsDeleteModalOpen(true);
    };

    const toggleTaken = (medId: string, scheduledTime: string) => {
        const targetDateStr = formatDate(selectedDate);
        // Check if already taken for this specific slot today
        // For simplicity in this demo, we'll look for a log entry that matches today & scheduledTime

        // This logic is simplified. In a real app, 'scheduledTime' needs to be combined with 'date'.
        // Here we just toggle "taken today for this time slot"

        const updatedMedications = patient.medications.map(med => {
            if (med.id !== medId) return med;

            const logIndex = med.takenLog.findIndex(log =>
                log.scheduledTime === scheduledTime &&
                log.takenAt.startsWith(targetDateStr)
            );

            let newLog = [...med.takenLog];
            if (logIndex > -1) {
                // Untoggle
                newLog.splice(logIndex, 1);
            } else {
                // Toggle on
                newLog.push({
                    scheduledTime,
                    takenAt: `${targetDateStr}T${new Date().toISOString().split('T')[1]}`,
                    taken: true
                });
            }
            return { ...med, takenLog: newLog };
        });

        const updatedPatient = { ...patient, medications: updatedMedications };
        updatePatient(updatedPatient);
        onUpdate(updatedPatient);
    };

    const isTakenOnDate = (med: Medication, time: string, date: Date) => {
        const dateStr = formatDate(date);
        return med.takenLog.some(log => log.scheduledTime === time && log.takenAt.startsWith(dateStr));
    };

    // Filter medications active on the selected date
    const getActiveMedicationsForDate = (date: Date) => {
        const targetTime = date.getTime();

        return patient.medications.filter(med => {
            const start = new Date(med.startDate);
            start.setHours(0, 0, 0, 0);

            if (start.getTime() > targetTime) return false;

            if (med.isChronic) return true;

            if (med.durationDays) {
                const end = new Date(start);
                end.setDate(end.getDate() + med.durationDays);
                return targetTime < end.getTime();
            }

            return true;
        });
    };

    const activeMeds = getActiveMedicationsForDate(selectedDate);

    // Group medications by time for the timeline
    const timeGroups = activeMeds.reduce((groups, med) => {
        med.times.forEach(time => {
            if (!groups[time]) groups[time] = [];
            groups[time].push(med);
        });
        return groups;
    }, {} as Record<string, Medication[]>);

    const sortedTimes = Object.keys(timeGroups).sort();

    const formatTimeToAMPM = (time: string) => {
        const [hours, minutes] = time.split(':');
        const h = parseInt(hours);
        const ampm = h >= 12 ? 'م' : 'ص';
        const displayH = h % 12 || 12;
        return `${displayH}:${minutes} ${ampm}`;
    };

    const dailyCompletionRate = calculateAdherence(patient, 0);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-6">
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">أدويتي</h2>
                    <div className="flex items-center gap-3 bg-primary-50/50 dark:bg-primary-900/10 px-4 py-2 rounded-2xl border border-primary-100 dark:border-primary-900/20 shadow-soft transition-all duration-300">
                        <div className="relative w-12 h-12">
                            <svg className="w-12 h-12 transform -rotate-90">
                                <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="5" fill="transparent" className="text-primary-100/50 dark:text-primary-900/20" />
                                <circle
                                    cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="5" fill="transparent"
                                    strokeDasharray={125.6} strokeDashoffset={125.6 * (1 - dailyCompletionRate / 100)}
                                    strokeLinecap="round" className="text-primary-600 dark:text-primary-400 transition-all duration-700 ease-out"
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-xs font-black text-primary-700 dark:text-primary-400">
                                %{dailyCompletionRate}
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest leading-none mb-1">إنجاز اليوم</span>
                            <span className="text-[9px] text-primary-400 dark:text-primary-500 font-bold leading-none">تطورك المستمر</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <button
                        onClick={toggleNotifications}
                        onContextMenu={(e) => { e.preventDefault(); sendTestNotification(); }}
                        title={notificationsEnabled ? 'إيقاف التنبيهات' : 'تفعيل التنبيهات (اضغط مطولاً للتجربة)'}
                        className={`p-3 rounded-xl border transition-all flex items-center justify-center flex-1 md:flex-none gap-3 ${notificationsEnabled
                            ? 'bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-900/30 text-amber-600 dark:text-amber-400 shadow-soft'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                    >
                        {notificationsEnabled ? <Bell className="w-5 h-5 fill-current" /> : <BellOff className="w-5 h-5" />}
                        <span className="text-sm font-black hidden sm:inline">
                            {notificationsEnabled ? 'التنبيهات مفعلة' : 'تفعيل التنبيهات'}
                        </span>
                    </button>
                    <Button onClick={() => setIsAddModalOpen(true)} leftIcon={<Plus className="w-5 h-5" />} className="flex-1 md:flex-none h-12 px-6 font-black shadow-premium">
                        إضافة دواء جديد
                    </Button>
                </div>
            </div>

            {/* Date Navigator & Schedule */}
            <Card className="transition-all duration-300 shadow-soft border-slate-100 dark:border-slate-800">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-8 pb-8 border-b dark:border-slate-800">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={handlePrevDay}
                            className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 transition-all border border-transparent hover:border-slate-200"
                        >
                            <ChevronRight className="w-7 h-7" />
                        </button>

                        <div className="text-center min-w-[200px]">
                            <p className="text-[10px] font-black text-primary-600 dark:text-primary-400 mb-1 uppercase tracking-widest">
                                {isToday(selectedDate) ? 'جدول المواعيد اليوم' : 'جدول الأدوية'}
                            </p>
                            <p className="text-xl font-black text-slate-900 dark:text-white leading-tight">
                                {selectedDate.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </p>
                        </div>

                        <button
                            onClick={handleNextDay}
                            className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 transition-all border border-transparent hover:border-slate-200"
                        >
                            <ChevronLeft className="w-7 h-7" />
                        </button>
                    </div>

                    {!isToday(selectedDate) && (
                        <Button variant="outline" size="sm" onClick={handleGoToToday} leftIcon={<RotateCcw className="w-4 h-4" />} className="rounded-full font-black px-5 border-slate-200">
                            العودة لليوم
                        </Button>
                    )}
                </div>

                {activeMeds.length === 0 ? (
                    <div className="text-center py-16 text-slate-400 dark:text-slate-600">
                        {patient.medications.length === 0 ? (
                            <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
                                <div className="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 border-2 border-dashed border-slate-200 dark:border-slate-800">
                                    <Pill className="w-10 h-10 text-slate-300" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-2">لا توجد أدوية محفوظة</h3>
                                <p className="text-slate-500 max-w-xs mx-auto mb-8">لم تقم بإضافة أي أدوية لجدولك العلاجي بعد.</p>
                                <Button
                                    onClick={() => setIsAddModalOpen(true)}
                                    className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold shadow-lg shadow-primary-500/30 hover:shadow-primary-600/40 transition-all hover:-translate-y-1"
                                >
                                    <Plus className="w-5 h-5 ml-2" />
                                    إضافة دواء الأول
                                </Button>
                            </div>
                        ) : (
                            <>
                                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-dashed border-slate-200 dark:border-slate-800">
                                    <Pill className="w-10 h-10 opacity-30" />
                                </div>
                                <p className="font-black text-lg">لا يوجد أدوية مجدولة لهذا التوقيت</p>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="space-y-10 relative before:absolute before:right-7 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800 transition-all duration-300">
                        {sortedTimes.map(time => (
                            <div key={time} className="relative pr-14">
                                {/* Time Marker */}
                                <div className="absolute right-4 top-0 bg-white dark:bg-[#1e293b] p-1 rounded-full z-10 transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center border-2 border-primary-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary-600"></div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 mb-3">
                                    <h3 className="text-lg font-black text-primary-900 dark:text-primary-100 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-lg transition-colors">
                                        {formatTimeToAMPM(time)}
                                    </h3>
                                    <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">({time})</span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {timeGroups[time].map(med => {
                                        const taken = isTakenOnDate(med, time, selectedDate);
                                        return (
                                            <div
                                                key={`${med.id}-${time}`}
                                                className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${taken
                                                    ? 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/10 opacity-60 grayscale-[0.2]'
                                                    : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 shadow-soft hover:shadow-premium hover:border-primary-100 dark:hover:border-primary-900 group/item'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${taken ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 group-hover/item:scale-110'}`}>
                                                        <Pill className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-0.5">
                                                            <p className={`font-black tracking-tight transition-colors ${taken ? 'text-slate-400 dark:text-slate-600' : 'text-slate-900 dark:text-white'}`}>{med.name}</p>
                                                            {med.isChronic && (
                                                                <span className="text-[8px] bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 px-1.5 py-0.5 rounded-full font-black border border-purple-100 dark:border-purple-900/10 uppercase">مزمن</span>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-slate-500 dark:text-slate-400 font-bold">{med.dosage}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => !isFuture && toggleTaken(med.id, time)}
                                                    disabled={isFuture}
                                                    className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${taken
                                                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-premium'
                                                        : isFuture
                                                            ? 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-200 dark:text-slate-700 cursor-not-allowed'
                                                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary-500 dark:hover:border-primary-500 text-slate-200 dark:text-slate-600 hover:text-primary-500 scale-100 hover:scale-110'
                                                        }`}
                                                >
                                                    <Check className="w-6 h-6" strokeWidth={4} />
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            {/* All Medications List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {patient.medications.map(med => (
                    <Card key={med.id} className="relative group dark:bg-[#1e293b] border-gray-200 dark:border-gray-800 transition-colors duration-300">
                        <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                            <button onClick={() => handleDeleteClick(med)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-xl flex items-center justify-center text-primary-600 dark:text-primary-400 transition-colors">
                                <Pill className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{med.name}</h3>
                                    {med.isChronic && (
                                        <span className="text-[10px] bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 px-2 py-0.5 rounded font-bold border border-purple-200 dark:border-purple-800/50">
                                            علاج مستمر
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-sm bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2.5 py-0.5 rounded-lg font-medium transition-colors">
                                        {med.dosage}
                                    </span>
                                    {med.instruction && med.instruction !== 'لا يوجد تفضيل' && (
                                        <span className="text-xs text-amber-700 dark:text-amber-500 font-bold">{med.instruction}</span>
                                    )}
                                </div>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {med.times.map((t, i) => (
                                        <span key={i} className="text-xs font-mono bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-2 py-1 rounded border border-blue-100 dark:border-blue-900/30 transition-colors">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                {med.notes && (
                                    <p className="text-sm text-gray-500 dark:text-gray-400 bg-yellow-50 dark:bg-yellow-900/10 p-2 rounded-lg border border-yellow-100 dark:border-yellow-900/20 transition-colors">
                                        {med.notes}
                                    </p>
                                )}
                                {!med.isChronic && med.durationDays && <p className="mt-3 text-xs text-gray-400 dark:text-gray-500 font-medium">المدة: {med.durationDays} أيام</p>}
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Add Medication Modal */}
            <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="إضافة دواء جديد">
                <form onSubmit={handleAddMedication} className="space-y-4">
                    <Input
                        label="اسم الدواء *"
                        value={newMed.name}
                        onChange={e => setNewMed({ ...newMed, name: e.target.value })}
                        required
                        placeholder="مثال: Concor"
                    />
                    <Input
                        label="الجرعة *"
                        value={newMed.dosage}
                        onChange={e => setNewMed({ ...newMed, dosage: e.target.value })}
                        required
                        placeholder="مثال: 5mg"
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">عدد المرات يومياً</label>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4].map(num => (
                                <button
                                    key={num}
                                    type="button"
                                    onClick={() => handleTimesPerDayChange(num)}
                                    className={`flex-1 py-2 rounded-md border text-sm font-bold transition-all ${newMed.timesPerDay === num ? 'radio-selected border-primary-600 ring-2 ring-primary-200' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                                >
                                    {num} مرات
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {newMed.times?.map((time, idx) => (
                            <div key={idx}>
                                <label className="block text-xs font-medium text-gray-500 mb-1">الجرعة {idx + 1}</label>
                                <input
                                    type="time"
                                    className="w-full rounded-md border border-gray-300 p-2 text-center"
                                    value={time}
                                    onChange={e => handleTimeChange(idx, e.target.value)}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            type="date"
                            label="تاريخ البدء"
                            value={newMed.startDate}
                            onChange={e => setNewMed({ ...newMed, startDate: e.target.value })}
                        />
                        <div className="flex flex-col justify-end pb-1">
                            <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200">
                                <input
                                    type="checkbox"
                                    checked={newMed.isChronic}
                                    onChange={e => setNewMed({ ...newMed, isChronic: e.target.checked })}
                                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                                />
                                <span className="text-sm font-medium text-gray-700">علاج مزمن/مستمر</span>
                            </label>
                        </div>
                    </div>

                    {!newMed.isChronic && (
                        <Input
                            type="number"
                            label="المدة (أيام)"
                            min={1}
                            value={newMed.durationDays}
                            onChange={e => setNewMed({ ...newMed, durationDays: parseInt(e.target.value) })}
                        />
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">تعليمات التناول</label>
                        <div className="flex gap-2">
                            {['قبل الأكل', 'بعد الأكل', 'لا يوجد تفضيل'].map(inst => (
                                <button
                                    key={inst}
                                    type="button"
                                    onClick={() => setNewMed({ ...newMed, instruction: inst as any })}
                                    className={`flex-1 py-1.5 px-2 rounded-md border text-sm font-bold transition-all ${newMed.instruction === inst ? 'radio-selected border-primary-600 ring-2 ring-primary-200' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                                >
                                    {inst}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-4">
                        <Button type="submit" className="w-full h-12 text-lg">حفظ الدواء</Button>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="تأكيد الحذف">
                <div className="space-y-4 py-2">
                    <div className="flex flex-col items-center text-center gap-3 text-slate-600 p-4">
                        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-2">
                            <Trash2 className="w-8 h-8" />
                        </div>
                        <h3 className="font-bold text-xl text-slate-800">حذف الدواء؟</h3>
                        <p className="font-medium">هل أنت متأكد من حذف <span className="text-red-600 font-black">"{medToDelete?.name}"</span>؟</p>
                        <p className="text-sm text-slate-500">لا يمكن التراجع عن هذا الإجراء وسيتم فقد سجلات الالتزام.</p>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <Button variant="outline" className="flex-1 border-slate-200 text-slate-600 hover:bg-slate-50 font-bold" onClick={() => setIsDeleteModalOpen(false)}>إلغاء</Button>
                        <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold shadow-lg shadow-red-500/30" onClick={confirmDelete}>حذف نهائي</Button>
                    </div>
                </div>
            </Modal>

            {/* Custom Toast Notification */}
            {showToast && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="bg-emerald-600 text-white px-6 py-3 rounded-full shadow-lg shadow-emerald-600/30 flex items-center gap-3">
                        <div className="bg-white/20 p-1 rounded-full">
                            <Check className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-sm">{toastMessage}</span>
                    </div>
                </div>
            )}
        </div>
    );
};
