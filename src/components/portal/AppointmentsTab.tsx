import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Patient, Appointment, AppointmentStatus } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { updatePatient } from '../../utils/storage';

interface AppointmentsTabProps {
    patient: Patient;
    onUpdate: (patient: Patient) => void;
}

export const AppointmentsTab: React.FC<AppointmentsTabProps> = ({ patient, onUpdate }) => {
    const [isBookModalOpen, setIsBookModalOpen] = useState(false);
    const [isAdminConfirmOpen, setIsAdminConfirmOpen] = useState(false);
    const [confirmingApptId, setConfirmingApptId] = useState<string | null>(null);
    const [confirmedTime, setConfirmedTime] = useState('07:30 مساءً');
    const [newAppt, setNewAppt] = useState<Partial<Appointment>>({
        type: 'كشف عادي',
        specialty: 'باطنة',
        preferredDate: '',
        preferredTimeSlot: 'صباحاً',
        symptoms: ''
    });

    const handleBook = (e: React.FormEvent) => {
        e.preventDefault();
        const appointment: Appointment = {
            id: crypto.randomUUID(),
            patientId: patient.patientId,
            type: newAppt.type!,
            specialty: newAppt.specialty!,
            preferredDate: newAppt.preferredDate!,
            preferredTimeSlot: newAppt.preferredTimeSlot as any,
            symptoms: newAppt.symptoms,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        const updatedPatient = {
            ...patient,
            appointments: [appointment, ...patient.appointments]
        };

        updatePatient(updatedPatient);
        onUpdate(updatedPatient);
        alert('تم استلام طلبك! سيقوم موظف الاستقبال بالتواصل معك لتأكيد الموعد قريباً.');
        setIsBookModalOpen(false);
        setNewAppt({
            type: 'كشف عادي',
            specialty: 'باطنة',
            preferredDate: '',
            preferredTimeSlot: 'صباحاً',
            symptoms: ''
        });
    };

    const handleCancel = (id: string) => {
        if (confirm('هل أنت متأكد من إلغاء هذا الموعد؟')) {
            const updatedAppointments = patient.appointments.map(a =>
                a.id === id ? { ...a, status: 'cancelled' as AppointmentStatus } : a
            );
            const updatedPatient = { ...patient, appointments: updatedAppointments };
            updatePatient(updatedPatient);
            onUpdate(updatedPatient);
        }
    };

    const handleAdminConfirm = (e: React.FormEvent) => {
        e.preventDefault();
        if (!confirmingApptId) return;

        const updatedAppointments = patient.appointments.map(a =>
            a.id === confirmingApptId ? { ...a, status: 'confirmed' as AppointmentStatus, confirmedDateTime: confirmedTime } : a
        );
        const updatedPatient = { ...patient, appointments: updatedAppointments };
        updatePatient(updatedPatient);
        onUpdate(updatedPatient);
        setIsAdminConfirmOpen(false);
        setConfirmingApptId(null);
    };

    const getStatusBadge = (status: AppointmentStatus) => {
        switch (status) {
            case 'pending': return <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full flex items-center gap-1"><Clock className="w-3 h-3" /> قيد الانتظار</span>;
            case 'confirmed': return <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full flex items-center gap-1"><CheckCircle className="w-3 h-3" /> مؤكد</span>;
            case 'completed': return <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full flex items-center gap-1"><CheckCircle className="w-3 h-3" /> مكتمل</span>;
            case 'cancelled': return <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full flex items-center gap-1"><XCircle className="w-3 h-3" /> ملغى</span>;
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Under Construction Banner */}
            <div className="bg-primary-50 dark:bg-primary-900/10 border border-primary-100 dark:border-primary-900/20 rounded-card p-6 flex gap-4 shadow-soft">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-premium shrink-0">
                    <AlertCircle className="w-6 h-6 text-primary-500" />
                </div>
                <div>
                    <h4 className="font-black text-primary-900 dark:text-primary-100 mb-1">نظام الحجز الذكي (النسخة التجريبية)</h4>
                    <p className="text-sm text-primary-800/70 dark:text-primary-400 font-bold leading-relaxed">
                        نحن نعمل حالياً على تطوير نظام حجز متكامل. حالياً يمكنك إرسال طلبات حجز وسيقوم فريقنا بالتواصل معك لتأكيد الموعد النهائي.
                    </p>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">جدول المواعيد</h2>
                    <p className="text-slate-500 dark:text-slate-400 font-bold text-sm mt-1">تواصل مباشرة مع طاقمنا الطبي</p>
                </div>
                <Button onClick={() => setIsBookModalOpen(true)} leftIcon={<Calendar className="w-5 h-5" />} className="h-12 px-6 font-black shadow-premium">
                    طلب موعد جديد
                </Button>
            </div>

            <div className="space-y-4">
                {patient.appointments.length === 0 ? (
                    <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-card border-4 border-dashed border-slate-100 dark:border-slate-800 flex flex-col items-center">
                        <div className="w-24 h-24 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-premium mb-6">
                            <Calendar className="h-10 w-10 text-slate-300 dark:text-slate-600" />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">لا توجد طلبات حجز حالية</h3>
                        <p className="text-slate-500 dark:text-slate-400 font-bold max-w-sm px-4 leading-relaxed">يمكنك طلب حجز موعد جديد في أي من التخصصات المتاحة وسنعود إليك خلال ساعة عمل لتأكيد الموعد.</p>
                        <div className="mt-8">
                            <Button size="lg" onClick={() => setIsBookModalOpen(true)} className="px-10 shadow-premium font-black">إرسال طلب حجز الآن</Button>
                        </div>
                    </div>
                ) : (
                    patient.appointments.map(appt => (
                        <Card key={appt.id} className="relative overflow-hidden group border-slate-100 dark:border-slate-800 shadow-soft hover:shadow-premium transition-all duration-300">
                            {appt.status === 'confirmed' && (
                                <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[9px] font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-widest shadow-lg">
                                    موعد مؤكد
                                </div>
                            )}
                            {appt.status === 'pending' && (
                                <div className="absolute top-0 right-0 bg-primary-500 text-white text-[9px] font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-widest shadow-lg">
                                    قيد المراجعة
                                </div>
                            )}
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-2">
                                <div className="flex items-start gap-6">
                                    <div className={`p-5 rounded-2xl shadow-soft transition-all group-hover:scale-105 duration-300 ${appt.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-primary-50 text-primary-600 dark:bg-primary-900/20'}`}>
                                        <Calendar className="w-10 h-10" />
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <h3 className="font-black text-slate-900 dark:text-white text-xl leading-none">{appt.type} - {appt.specialty}</h3>
                                            <div className="scale-90">{getStatusBadge(appt.status)}</div>
                                        </div>
                                        <div className="text-sm space-y-3">
                                            <div className="flex flex-wrap items-center gap-6">
                                                <div className="flex items-center gap-2 group/icon">
                                                    <div className="p-1.5 bg-slate-50 dark:bg-slate-800 rounded-lg group-hover/icon:bg-primary-50 dark:group-hover/icon:bg-primary-900/20 transition-colors">
                                                        <Calendar className="w-4 h-4 text-slate-400 dark:text-slate-600 group-hover/icon:text-primary-500" />
                                                    </div>
                                                    <span className="font-black text-slate-900 dark:text-slate-100">{appt.preferredDate}</span>
                                                </div>
                                                <div className="flex items-center gap-2 group/icon">
                                                    <div className="p-1.5 bg-slate-50 dark:bg-slate-800 rounded-lg group-hover/icon:bg-primary-50 dark:group-hover/icon:bg-primary-900/20 transition-colors">
                                                        <Clock className="w-4 h-4 text-slate-400 dark:text-slate-600 group-hover/icon:text-primary-500" />
                                                    </div>
                                                    {appt.status === 'confirmed' ? (
                                                        <span className="text-emerald-600 dark:text-emerald-400 font-black">{appt.confirmedDateTime}</span>
                                                    ) : (
                                                        <span className="text-slate-600 dark:text-slate-400 font-black">{appt.preferredTimeSlot}</span>
                                                    )}
                                                </div>
                                            </div>
                                            {appt.status === 'pending' && (
                                                <p className="text-[10px] text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 inline-block px-3 py-1 rounded-full font-black uppercase tracking-wider border border-primary-100 dark:border-primary-900/30">
                                                    * سيتم تحديد الوقت النهائي قريباً
                                                </p>
                                            )}
                                            {appt.doctor && (
                                                <div className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                                    <p className="font-black text-slate-900 dark:text-white">د. {appt.doctor}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 md:mt-0 flex gap-3 w-full md:w-auto items-center">
                                    {/* Admin Action (Simulation) */}
                                    {appt.status === 'pending' && (
                                        <button
                                            onClick={() => { setConfirmingApptId(appt.id); setIsAdminConfirmOpen(true); }}
                                            className="opacity-0 group-hover:opacity-100 transition-all p-3 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-xl text-[10px] font-black border border-primary-100 dark:border-primary-900/30 uppercase tracking-widest"
                                            title="فقط للعرض: تأكيد الموعد"
                                        >
                                            تأكيد (محاكاة)
                                        </button>
                                    )}

                                    {appt.status === 'pending' && (
                                        <Button variant="outline" size="sm" className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 border-red-100 h-10 px-5 font-black uppercase" onClick={() => handleCancel(appt.id)}>
                                            إلغاء الطلب
                                        </Button>
                                    )}
                                    {appt.status === 'confirmed' && (
                                        <Button variant="outline" size="sm" className="text-slate-400 border-slate-200 h-10 px-5 font-black uppercase" onClick={() => handleCancel(appt.id)}>
                                            إلغاء
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            <Modal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)} title="إرسال طلب حجز موعد">
                <form onSubmit={handleBook} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">نوع الكشف</label>
                        <select
                            className="w-full rounded-lg border border-gray-300 p-2"
                            value={newAppt.type}
                            onChange={e => setNewAppt({ ...newAppt, type: e.target.value })}
                        >
                            <option>كشف عادي</option>
                            <option>متابعة</option>
                            <option>استشارة</option>
                            <option>طوارئ</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">التخصص</label>
                        <select
                            className="w-full rounded-lg border border-gray-300 p-2"
                            value={newAppt.specialty}
                            onChange={e => setNewAppt({ ...newAppt, specialty: e.target.value })}
                        >
                            <option>باطنة</option>
                            <option>عظام</option>
                            <option>أطفال</option>
                            <option>جلدية</option>
                            <option>قلب وأوعية دموية</option>
                            <option>أنف وأذن وحنجرة</option>
                            <option>عيون</option>
                            <option>أسنان</option>
                            <option>نساء وتوليد</option>
                            <option>مسالك بولية</option>
                            <option>أخرى</option>
                        </select>
                    </div>

                    <Input
                        type="date"
                        label="التاريخ المفضل"
                        value={newAppt.preferredDate}
                        onChange={e => setNewAppt({ ...newAppt, preferredDate: e.target.value })}
                        min={new Date().toISOString().split('T')[0]}
                        required
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">الوقت المفضل</label>
                        <div className="flex gap-2">
                            {['صباحاً', 'ظهراً', 'مساءً'].map(t => (
                                <button
                                    key={t}
                                    type="button"
                                    onClick={() => setNewAppt({ ...newAppt, preferredTimeSlot: t as any })}
                                    className={`flex-1 py-2 rounded-lg border transition-all ${newAppt.preferredTimeSlot === t ? 'bg-primary-50 border-primary-500 text-primary-700 shadow-sm' : 'border-gray-200 hover:bg-gray-50'}`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <Input
                        label="وصف الأعراض (اختياري)"
                        value={newAppt.symptoms}
                        onChange={e => setNewAppt({ ...newAppt, symptoms: e.target.value })}
                        placeholder="اشرح ما تشعر به باختصار..."
                    />

                    <Button type="submit" className="w-full h-12 mt-4 text-lg">إرسال الطلب</Button>
                </form>
            </Modal>

            {/* Admin Simulation Modal */}
            <Modal isOpen={isAdminConfirmOpen} onClose={() => setIsAdminConfirmOpen(false)} title="تأكيد الموعد (محاكاة الموظف)">
                <form onSubmit={handleAdminConfirm} className="space-y-4">
                    <p className="text-sm text-gray-500 bg-blue-50 p-3 rounded-lg border border-blue-100">
                        بصفتك موظف العيادة، يمكنك الآن تحديد الوقت الدقيق للموعد لتأكيده للمريض.
                    </p>
                    <Input
                        label="الوقت النهائي للموعد"
                        value={confirmedTime}
                        onChange={e => setConfirmedTime(e.target.value)}
                        placeholder="مثال: 07:30 مساءً"
                        required
                    />
                    <div className="flex gap-2">
                        <Button variant="outline" className="flex-1" onClick={() => setIsAdminConfirmOpen(false)}>إلغاء</Button>
                        <Button type="submit" className="flex-1">تأكيد الموعد</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};
