import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import html2canvas from 'html2canvas';
import { Save, User, Phone, Lock, CheckCircle, AlertCircle, ChevronRight, Download, Printer, Activity, FileText } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Card } from '../components/ui/Card';

import { Patient } from '../types';
import { addPatient, getPatients } from '../utils/storage';

export const RegisterPage = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [successData, setSuccessData] = useState<Patient | null>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    const [formData, setFormData] = useState({
        name: '',
        nationalId: '',
        dateOfBirth: '',
        gender: 'ذكر',
        phone: '',
        email: '',
        address: '',
        bloodType: 'غير معروف',
        emergencyName: '',
        emergencyPhone: '',
        emergencyRelationship: 'قريب',
        pin: '',
        confirmPin: '',
        chronicDiseases: '',
        currentMedications: '',
        allergies: '',
        consent: false
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (formData.name.length < 3) newErrors.name = "الاسم يجب أن يكون 3 أحرف على الأقل";
        if (!/^\d{14}$/.test(formData.nationalId)) newErrors.nationalId = "الرقم القومي يجب أن يتكون من 14 رقم";
        // Check uniqueness of National ID
        const existing = getPatients().find(p => p.nationalId === formData.nationalId);
        if (existing) newErrors.nationalId = "هذا الرقم القومي مسجل بالفعل";

        if (!formData.dateOfBirth) newErrors.dateOfBirth = "تاريخ الميلاد مطلوب";
        if (!formData.phone) newErrors.phone = "رقم الهاتف مطلوب";
        // Simple phone regex for Egypt
        if (formData.phone && !/^(01|00201|\+201)[0-1-2-5]\d{8}$/.test(formData.phone)) newErrors.phone = "رقم الهاتف غير صحيح (يجب أن يكون رقم مصري)";

        if (!formData.emergencyName) newErrors.emergencyName = "اسم جهة الاتصال للطوارئ مطلوب";
        if (!formData.emergencyPhone) newErrors.emergencyPhone = "رقم هاتف الطوارئ مطلوب";

        if (!/^\d{4}$/.test(formData.pin)) newErrors.pin = "رمز PIN يجب أن يتكون من 4 أرقام";
        if (formData.pin !== formData.confirmPin) newErrors.confirmPin = "رمز PIN غير متطابق";

        if (!formData.consent) newErrors.consent = "يجب الموافقة على صحة البيانات للمتابعة";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        const newPatient: Patient = {
            id: crypto.randomUUID(),
            patientId: Math.floor(10000000 + Math.random() * 90000000).toString(), // 8 digit
            name: formData.name,
            nationalId: formData.nationalId,
            dateOfBirth: formData.dateOfBirth,
            gender: formData.gender as any,
            phone: formData.phone,
            email: formData.email,
            address: formData.address,
            bloodType: formData.bloodType as any,
            emergencyContact: {
                name: formData.emergencyName,
                phone: formData.emergencyPhone,
                relationship: formData.emergencyRelationship
            },
            pin: formData.pin,
            chronicDiseases: formData.chronicDiseases,
            currentMedicationsText: formData.currentMedications,
            allergies: formData.allergies,
            medications: [],
            vitalSigns: [],
            appointments: [],
            visits: [],
            labResults: [],
            createdAt: new Date().toISOString()
        };

        addPatient(newPatient);
        setSuccessData(newPatient);
        setIsLoading(false);
    };

    const handleDownloadHealthCard = async () => {
        if (cardRef.current) {
            try {
                const canvas = await html2canvas(cardRef.current, {
                    scale: 4, // High quality
                    backgroundColor: null,
                    logging: false,
                    useCORS: true
                });
                const pngFile = canvas.toDataURL("image/png");
                const downloadLink = document.createElement("a");
                downloadLink.download = `HealthCard-${successData?.patientId}.png`;
                downloadLink.href = pngFile;
                downloadLink.click();
            } catch (err) {
                console.error("Failed to generate health card", err);
            }
        }
    };

    if (successData) {
        return (
            <div className="max-w-xl mx-auto py-16 px-4">
                <Card className="text-center p-12 border-success/20 ring-4 ring-success/10 shadow-premium">
                    <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-success-600" />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 mb-2 font-black">تم التسجيل بنجاح!</h2>
                    <p className="text-slate-500 mb-10 text-lg">رقم ملف المريض الخاص بك هو: <span className="font-black text-primary-700 text-2xl">{successData.patientId}</span></p>

                    <div className="bg-white p-8 rounded-card border border-slate-100 inline-block mb-10 shadow-premium">
                        <QRCodeSVG
                            id="qr-code-svg"
                            value={JSON.stringify({ type: 'patient', id: successData.patientId })}
                            size={200}
                            level={"H"}
                            includeMargin={true}
                        />
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-right">
                        <div className="flex gap-3">
                            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-amber-800">
                                <strong>تنبيه هام:</strong> يرجى حفظ هذا الرمز QR أو رقم الملف. ستحتاج إليهما في كل مرة تريد فيها الوصول إلى ملفك الطبي أو عند زيارة العيادة.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                        <Button variant="outline" onClick={handleDownloadHealthCard}>
                            <Download className="ml-2 w-4 h-4" />
                            تحميل البطاقة الرقمية
                        </Button>
                        <Button variant="outline" onClick={() => window.print()}>
                            <Printer className="ml-2 w-4 h-4" />
                            طباعة
                        </Button>
                    </div>

                    <Button className="w-full" size="lg" onClick={() => navigate(`/patient-portal/${successData.patientId}`)}>
                        الذهاب إلى ملفي الطبي
                        <ChevronRight className="mr-2 w-5 h-5" />
                    </Button>
                </Card>

                {/* Hidden Health Card Template for Export */}
                <div className="fixed -left-[2000px] top-0">
                    <div
                        ref={cardRef}
                        className="w-[1011px] h-[638px] bg-gradient-to-br from-primary-600 to-primary-900 text-white rounded-[40px] p-12 flex flex-col justify-between relative overflow-hidden shadow-2xl"
                    >
                        {/* Background Decorative Circles */}
                        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-400/20 rounded-full blur-3xl"></div>

                        {/* Header */}
                        <div className="flex justify-between items-start relative z-10">
                            <div className="flex items-center gap-4">
                                <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md border border-white/30">
                                    <Activity className="w-12 h-12 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-4xl font-black tracking-tight uppercase">Health Card</h2>
                                    <p className="text-primary-100 text-xl font-medium">نظام المريض المتكامل</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-primary-200 text-lg uppercase tracking-widest font-bold">Priority Patient</p>
                            </div>
                        </div>

                        {/* Mid Section - QR Code */}
                        <div className="flex justify-center items-center relative z-10">
                            <div className="bg-white p-6 rounded-[32px] shadow-2xl border-4 border-white/50">
                                <QRCodeSVG
                                    value={JSON.stringify({ type: 'patient', id: successData.patientId })}
                                    size={240}
                                    level={"H"}
                                    includeMargin={false}
                                />
                            </div>
                        </div>

                        {/* Footer Info */}
                        <div className="flex justify-between items-end relative z-10">
                            <div className="space-y-2">
                                <p className="text-primary-200 text-sm uppercase tracking-widest font-bold">Patient Name</p>
                                <h3 className="text-4xl font-bold">{successData.name}</h3>
                            </div>
                            <div className="text-right space-y-2">
                                <p className="text-primary-200 text-sm uppercase tracking-widest font-bold">File ID</p>
                                <h3 className="text-4xl font-mono font-black">{successData.patientId}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto py-16 px-4">
            <div className="mb-12 text-center space-y-3">
                <h1 className="text-4xl font-black text-slate-900">تسجيل مريض جديد</h1>
                <p className="text-slate-500 text-lg font-medium">يرجى ملء البيانات بدقة لإنشاء ملفك الطبي الذكي</p>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Personal Info */}
                    <div className="space-y-8">
                        <h3 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600">
                                <User className="w-6 h-6" />
                            </div>
                            البيانات الشخصية
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="الاسم الكامل"
                                placeholder="أدخل اسمك رباعي"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                error={errors.name}
                                leftIcon={<User className="w-4 h-4 text-gray-400" />}
                            />
                            <Input
                                label="الرقم القومي"
                                placeholder="14 رقم"
                                maxLength={14}
                                value={formData.nationalId}
                                onChange={e => setFormData({ ...formData, nationalId: e.target.value.replace(/\D/g, '') })}
                                error={errors.nationalId}
                                leftIcon={<FileText className="w-4 h-4 text-gray-400" />}
                            />
                            <Input
                                type="date"
                                label="تاريخ الميلاد"
                                value={formData.dateOfBirth}
                                onChange={e => setFormData({ ...formData, dateOfBirth: e.target.value })}
                                error={errors.dateOfBirth}
                            />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">النوع</label>
                                <div className="flex gap-4 mt-2">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="gender" value="ذكر" checked={formData.gender === 'ذكر'} onChange={() => setFormData({ ...formData, gender: 'ذكر' })} className="text-primary-600 focus:ring-primary-500" />
                                        <span>ذكر</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="gender" value="أنثى" checked={formData.gender === 'أنثى'} onChange={() => setFormData({ ...formData, gender: 'أنثى' })} className="text-primary-600 focus:ring-primary-500" />
                                        <span>أنثى</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <h3 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                                <Phone className="w-6 h-6" />
                            </div>
                            بيانات الاتصال
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="رقم الهاتف"
                                placeholder="01xxxxxxxxx"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                error={errors.phone}
                                leftIcon={<Phone className="w-4 h-4 text-gray-400" />}
                            />
                            <Input
                                label="البريد الإلكتروني (اختياري)"
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-slate-700 mb-2">العنوان</label>
                                <textarea
                                    className="w-full rounded-button border border-slate-200 p-3 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all"
                                    rows={2}
                                    value={formData.address}
                                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Medical Info */}
                    <div className="space-y-8">
                        <h3 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                                <Activity className="w-6 h-6" />
                            </div>
                            البيانات الطبية
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">فصيلة الدم</label>
                                <select
                                    className="w-full rounded-button border border-slate-200 bg-white p-3 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all"
                                    value={formData.bloodType}
                                    onChange={e => setFormData({ ...formData, bloodType: e.target.value })}
                                >
                                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-', 'غير معروف'].map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="md:col-span-2 space-y-4">
                                <Textarea
                                    label="الأمراض المزمنة"
                                    placeholder="هل تعاني من أي أمراض مزمنة؟"
                                    rows={3}
                                    value={formData.chronicDiseases}
                                    onChange={e => setFormData({ ...formData, chronicDiseases: e.target.value })}
                                />
                                <Textarea
                                    label="الأدوية الحالية"
                                    placeholder="ما هي الأدوية التي تتناولها بانتظام؟"
                                    rows={3}
                                    value={formData.currentMedications}
                                    onChange={e => setFormData({ ...formData, currentMedications: e.target.value })}
                                />
                                <Textarea
                                    label="الحساسية"
                                    placeholder="هل لديك حساسية تجاه أي دواء أو طعام؟"
                                    rows={3}
                                    value={formData.allergies}
                                    onChange={e => setFormData({ ...formData, allergies: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Emergency Contact */}
                    <div className="space-y-8">
                        <h3 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center text-red-600">
                                <AlertCircle className="w-6 h-6" />
                            </div>
                            جهة الاتصال للطوارئ
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="الاسم"
                                value={formData.emergencyName}
                                onChange={e => setFormData({ ...formData, emergencyName: e.target.value })}
                                error={errors.emergencyName}
                            />
                            <Input
                                label="رقم الهاتف"
                                placeholder="01xxxxxxxxx"
                                value={formData.emergencyPhone}
                                onChange={e => setFormData({ ...formData, emergencyPhone: e.target.value })}
                                error={errors.emergencyPhone}
                            />
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">صلة القرابة</label>
                                <select
                                    className="w-full rounded-button border border-slate-200 bg-white p-3 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all"
                                    value={formData.emergencyRelationship}
                                    onChange={e => setFormData({ ...formData, emergencyRelationship: e.target.value })}
                                >
                                    <option value="أب">أب</option>
                                    <option value="أم">أم</option>
                                    <option value="أخ">أخ</option>
                                    <option value="أخت">أخت</option>
                                    <option value="زوج">زوج</option>
                                    <option value="زوجة">زوجة</option>
                                    <option value="ابن">ابن</option>
                                    <option value="ابنة">ابنة</option>
                                    <option value="قريب">قريب / أخرى</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* PIN Security */}
                    <div className="space-y-8">
                        <h3 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                                <Lock className="w-6 h-6" />
                            </div>
                            تأمين الحساب
                        </h3>
                        <div className="bg-primary-50 p-6 rounded-card border border-primary-100 flex gap-4 text-primary-900 mb-4 shadow-sm">
                            <Lock className="w-6 h-6 mt-0.5 text-primary-600 flex-shrink-0" />
                            <p className="text-sm font-medium leading-relaxed">قم بتعيين رمز PIN من 4 أرقام. ستحتاج لهذا الرمز للدخول إلى ملفك الطبي أو عند زيارة الطبيب.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="رمز PIN (4 أرقام)"
                                type="password"
                                maxLength={4}
                                placeholder="****"
                                value={formData.pin}
                                onChange={e => setFormData({ ...formData, pin: e.target.value.replace(/\D/g, '') })}
                                error={errors.pin}
                            />
                            <Input
                                label="تأكيد رمز PIN"
                                type="password"
                                maxLength={4}
                                placeholder="****"
                                value={formData.confirmPin}
                                onChange={e => setFormData({ ...formData, confirmPin: e.target.value.replace(/\D/g, '') })}
                                error={errors.confirmPin}
                            />
                        </div>
                    </div>

                    <div className="pt-6 border-t border-gray-200 space-y-4">
                        <div className="flex items-start gap-3">
                            <input
                                type="checkbox"
                                id="consent"
                                checked={formData.consent}
                                onChange={e => setFormData({ ...formData, consent: e.target.checked })}
                                className="mt-1 w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500 cursor-pointer"
                            />
                            <label htmlFor="consent" className="text-sm text-gray-700 cursor-pointer select-none">
                                أقر بأن جميع البيانات المدخلة صحيحة وعلى مسؤوليتي الشخصية
                            </label>
                        </div>
                        {errors.consent && <p className="text-xs text-red-500 mr-8">{errors.consent}</p>}

                        <Button
                            type="submit"
                            className="w-full text-lg h-12"
                            isLoading={isLoading}
                            leftIcon={<Save className="w-5 h-5" />}
                        >
                            تسجيل وحفظ البيانات
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};
