import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Plus, Activity, Heart, Scale, Droplet, Thermometer, Ruler, Calculator } from 'lucide-react';
import { Patient, VitalSign } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { updatePatient } from '../../utils/storage';

interface VitalsTabProps {
    patient: Patient;
    onUpdate: (patient: Patient) => void;
}

export const VitalsTab: React.FC<VitalsTabProps> = ({ patient, onUpdate }) => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newVital, setNewVital] = useState<Partial<VitalSign>>({
        date: new Date().toISOString(),
        bloodPressure: { systolic: 120, diastolic: 80 },
        glucoseType: 'عشوائي',
        temperature: 37,
        heartRate: 70
    });

    const handleAddVital = (e: React.FormEvent) => {
        e.preventDefault();

        // Basic Validation
        if (!newVital.weight || !newVital.glucose) {
            alert('يرجى إدخال الوزن وسكر الدم');
            return;
        }

        // Medical Range Validation
        const temp = Number(newVital.temperature);
        if (temp < 35 || temp > 42) {
            alert('درجة الحرارة يجب أن تكون بين 35 و 42 درجه مئوية');
            return;
        }

        const pulse = Number(newVital.heartRate);
        if (pulse < 30 || pulse > 220) {
            alert('نبض القلب يجب أن يكون بين 30 و 220 نبضة في الدقيقة');
            return;
        }

        const glucose = Number(newVital.glucose);
        if (glucose < 20 || glucose > 600) {
            alert('مستوى السكر يجب أن يكون بين 20 و 600 mg/dL');
            return;
        }

        const vital: VitalSign = {
            id: crypto.randomUUID(),
            date: newVital.date || new Date().toISOString(),
            bloodPressure: newVital.bloodPressure!,
            weight: Number(newVital.weight),
            height: Number(newVital.height || 0),
            glucose: glucose,
            glucoseType: newVital.glucoseType as any,
            temperature: temp,
            heartRate: pulse,
            notes: newVital.notes
        };

        const updatedPatient = {
            ...patient,
            vitalSigns: [...patient.vitalSigns, vital]
        };

        updatePatient(updatedPatient);
        onUpdate(updatedPatient);
        setIsAddModalOpen(false);
        setNewVital({
            date: new Date().toISOString(),
            bloodPressure: { systolic: 120, diastolic: 80 },
            glucoseType: 'عشوائي',
            temperature: 37,
            heartRate: 70
        });
    };

    // Prepare data for charts
    const chartData = patient.vitalSigns.map(v => ({
        date: new Date(v.date).toLocaleDateString('en-GB'),
        systolic: v.bloodPressure.systolic,
        diastolic: v.bloodPressure.diastolic,
        glucose: v.glucose,
        heartRate: v.heartRate,
        weight: v.weight
    })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const latest = patient.vitalSigns.length > 0 ? patient.vitalSigns[patient.vitalSigns.length - 1] : null;

    // Find the last record that had a height recording
    const lastHeightRecord = [...patient.vitalSigns].reverse().find(v => v.height && v.height > 0);
    const currentHeight = lastHeightRecord?.height;

    const calculateBMI = (weight?: number, height?: number) => {
        if (!weight || !height) return null;
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const value = parseFloat(bmi.toFixed(1));

        let status = '';
        let colorClass = '';
        let iconColor = '';

        if (value < 18.5) {
            status = 'نحافة';
            colorClass = 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800';
            iconColor = 'text-blue-500';
        } else if (value >= 18.5 && value <= 24.9) {
            status = 'وزن مثالي';
            colorClass = 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';
            iconColor = 'text-emerald-500';
        } else if (value >= 25 && value <= 29.9) {
            status = 'وزن زائد';
            colorClass = 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800';
            iconColor = 'text-orange-500';
        } else {
            status = 'سمنة';
            colorClass = 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800';
            iconColor = 'text-red-500';
        }

        return { value, status, colorClass, iconColor };
    };

    const bmiData = calculateBMI(latest?.weight, currentHeight);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">العلامات الحيوية</h2>
                    <p className="text-slate-500 dark:text-slate-400 font-bold text-sm mt-1">تتبع حالتك الصحية بدقة وكفاءة</p>
                </div>
                <Button onClick={() => setIsAddModalOpen(true)} leftIcon={<Plus className="w-5 h-5" />} className="h-12 px-6 font-black shadow-premium">
                    تسجيل قراءة جديدة
                </Button>
            </div>

            {/* Dashboard Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-white dark:bg-slate-900 border-r-4 border-r-red-500 shadow-soft hover:shadow-premium transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-xl text-red-600 dark:text-red-400 group-hover:scale-110 transition-transform"><Activity className="w-6 h-6" /></div>
                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{latest ? new Date(latest.date).toLocaleDateString() : '--'}</span>
                    </div>
                    <p className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">ضغط الدم</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white flex items-baseline">
                        {latest ? `${latest.bloodPressure.systolic}/${latest.bloodPressure.diastolic}` : '--/--'}
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600 mr-2 opacity-70 uppercase">mmHg</span>
                    </p>
                </Card>

                <Card className="bg-white dark:bg-slate-900 border-r-4 border-r-primary-500 shadow-soft hover:shadow-premium transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-primary-50 dark:bg-primary-900/20 p-3 rounded-xl text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform"><Droplet className="w-6 h-6" /></div>
                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{latest ? new Date(latest.date).toLocaleDateString() : '--'}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                        <p className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">سكر الدم</p>
                        {latest?.glucoseType && (
                            <span className="text-[8px] bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 px-2 py-0.5 rounded-full font-black uppercase">{latest.glucoseType}</span>
                        )}
                    </div>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">
                        {latest?.glucose || '--'}
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600 mr-1 uppercase">mg/dL</span>
                    </p>
                </Card>

                <Card className="bg-white dark:bg-slate-900 border-r-4 border-r-emerald-500 shadow-soft hover:shadow-premium transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-xl text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform"><Heart className="w-6 h-6" /></div>
                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{latest ? new Date(latest.date).toLocaleDateString() : '--'}</span>
                    </div>
                    <p className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">النبض</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">
                        {latest?.heartRate || '--'}
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600 mr-1 uppercase">bpm</span>
                    </p>
                </Card>

                <Card className="bg-white dark:bg-slate-900 border-r-4 border-r-amber-500 shadow-soft hover:shadow-premium transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-xl text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform"><Scale className="w-6 h-6" /></div>
                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{latest ? new Date(latest.date).toLocaleDateString() : '--'}</span>
                    </div>
                    <p className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">الوزن</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">
                        {latest?.weight || '--'}
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600 mr-1 uppercase">kg</span>
                    </p>
                </Card>

                <Card className="bg-white dark:bg-slate-900 border-r-4 border-r-orange-500 shadow-soft hover:shadow-premium transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-xl text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform"><Thermometer className="w-6 h-6" /></div>
                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{latest ? new Date(latest.date).toLocaleDateString() : '--'}</span>
                    </div>
                    <p className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">الحرارة</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">
                        {latest?.temperature || '--'}
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600 mr-1 uppercase">°C</span>
                    </p>
                </Card>

                <Card className="bg-white dark:bg-slate-900 border-r-4 border-r-indigo-500 shadow-soft hover:shadow-premium transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-xl text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform"><Ruler className="w-6 h-6" /></div>
                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{lastHeightRecord ? new Date(lastHeightRecord.date).toLocaleDateString() : '--'}</span>
                    </div>
                    <p className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">الطول</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">
                        {currentHeight || '--'}
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600 mr-1 uppercase">cm</span>
                    </p>
                </Card>

                <Card className="bg-white dark:bg-slate-900 border-r-4 border-r-violet-500 shadow-soft hover:shadow-premium transition-all duration-300 group col-span-1 sm:col-span-2 lg:col-span-1">
                    <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-xl transition-transform group-hover:scale-110 ${bmiData ? bmiData.colorClass.split(' ')[0] + ' ' + bmiData.iconColor : 'bg-slate-50 text-slate-400'}`}>
                            <Calculator className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{latest ? new Date(latest.date).toLocaleDateString() : '--'}</span>
                    </div>
                    <div className="flex justify-between items-end">
                        <div className="flex-1">
                            <p className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">مؤشر كتلة الجسم</p>
                            <p className="text-2xl font-black text-slate-900 dark:text-white">
                                {bmiData?.value || '--'}
                            </p>
                        </div>
                        {bmiData && (
                            <span className={`px-3 py-1 rounded-lg text-xs font-black border ${bmiData.colorClass}`}>
                                {bmiData.status}
                            </span>
                        )}
                    </div>
                </Card>
            </div>

            {chartData.length > 0 && (
                <div className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <Card title="مستوى الضغط (آخر القراءات)" className="shadow-soft border-slate-100 dark:border-slate-800">
                            <div className="h-72 mt-6 p-4 bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl" dir="ltr">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorSystolic" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="colorDiastolic" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>

                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} />
                                        <XAxis dataKey="date" tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} tickLine={false} axisLine={false} dy={10} />
                                        <YAxis domain={['auto', 'auto']} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} tickLine={false} axisLine={false} dx={-10} />
                                        <Tooltip
                                            contentStyle={{
                                                borderRadius: '16px',
                                                border: 'none',
                                                boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)',
                                                fontWeight: 'bold',
                                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                                padding: '12px 16px'
                                            }}
                                        />
                                        <Legend
                                            verticalAlign="top"
                                            height={36}
                                            iconType="circle"
                                            iconSize={8}
                                            wrapperStyle={{ fontWeight: '800', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="systolic"
                                            stroke="#ef4444"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorSystolic)"
                                            name="انقباضي"
                                            dot={{ r: 5, fill: '#ef4444', strokeWidth: 3, stroke: '#fff' }}
                                            activeDot={{ r: 8, strokeWidth: 0 }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="diastolic"
                                            stroke="#3b82f6"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorDiastolic)"
                                            name="انبساطي"
                                            dot={{ r: 5, fill: '#3b82f6', strokeWidth: 3, stroke: '#fff' }}
                                            activeDot={{ r: 8, strokeWidth: 0 }}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>

                        <Card title="سكر الدم (mg/dL)" className="shadow-soft border-slate-100 dark:border-slate-800">
                            <div className="h-72 mt-6 p-4 bg-slate-50/50 dark:bg-slate-800/50 rounded-2xl" dir="ltr">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorGlucose" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} />
                                        <XAxis dataKey="date" tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} tickLine={false} axisLine={false} dy={10} />
                                        <YAxis domain={['auto', 'auto']} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} tickLine={false} axisLine={false} dx={-10} />
                                        <Tooltip
                                            contentStyle={{
                                                borderRadius: '16px',
                                                border: 'none',
                                                boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)',
                                                fontWeight: 'bold',
                                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                                padding: '12px 16px'
                                            }}
                                        />
                                        <Legend
                                            verticalAlign="top"
                                            height={36}
                                            iconType="circle"
                                            iconSize={8}
                                            wrapperStyle={{ fontWeight: '800', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="glucose"
                                            stroke="#10b981"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorGlucose)"
                                            name="سكر الدم"
                                            dot={{ r: 5, fill: '#10b981', strokeWidth: 3, stroke: '#fff' }}
                                            activeDot={{ r: 8, strokeWidth: 0 }}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>
                    </div>

                    {/* History Table */}
                    <Card title="آخر القراءات المسجلة" className="shadow-soft border-slate-100 dark:border-slate-800 overflow-hidden">
                        <div className="overflow-x-auto -mx-8">
                            <table className="w-full text-right">
                                <thead>
                                    <tr className="bg-slate-50 dark:bg-slate-800/50 border-y border-slate-100 dark:border-slate-800">
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">التاريخ</th>
                                        <th className="px-4 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center">الضغط (mmHg)</th>
                                        <th className="px-4 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center">السكر (mg/dL)</th>
                                        <th className="px-4 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center">النبض (نبضة/د)</th>
                                        <th className="px-4 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center">الوزن (كجم)</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center">الحرارة (°C)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {patient.vitalSigns.slice().reverse().slice(0, 10).map(v => (
                                        <tr key={v.id} className="border-b border-slate-50 dark:border-slate-800 last:border-0 hover:bg-gray-50/80 dark:hover:bg-slate-800/80 transition-all duration-200 group">
                                            <td className="px-8 py-4 align-middle">
                                                <div className="flex flex-col justify-center h-full">
                                                    <span className="text-sm font-black text-slate-900 dark:text-white block">{new Date(v.date).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' })}</span>
                                                    <span className="text-[10px] font-bold text-slate-400">{new Date(v.date).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4 text-center align-middle">
                                                <span className="inline-flex items-center justify-center px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg font-black text-base group-hover:bg-white group-hover:shadow-sm transition-all">{v.bloodPressure.systolic}/{v.bloodPressure.diastolic}</span>
                                            </td>
                                            <td className="px-4 py-4 text-center align-middle">
                                                <span className="inline-flex items-center justify-center px-3 py-1.5 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg font-black text-base group-hover:bg-white group-hover:shadow-sm transition-all">
                                                    {v.glucose}
                                                    <span className="text-[10px] opacity-60 mr-1 font-bold pt-0.5">({v.glucoseType || 'عشوائي'})</span>
                                                </span>
                                            </td>
                                            <td className="px-4 py-4 text-center font-black text-slate-700 dark:text-slate-300 align-middle">{v.heartRate}</td>
                                            <td className="px-4 py-4 text-center font-black text-slate-700 dark:text-slate-300 align-middle">{v.weight}</td>
                                            <td className="px-8 py-4 text-center align-middle">
                                                <span className="inline-flex items-center justify-center px-3 py-1.5 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg font-black text-base group-hover:bg-white group-hover:shadow-sm transition-all">{v.temperature}°</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            )}

            {/* Add Modal */}
            <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="تسجيل قراءة حيوية جديدة">
                <form onSubmit={handleAddVital} className="space-y-4">
                    <Input
                        type="datetime-local"
                        label="التاريخ والوقت"
                        value={newVital.date ? newVital.date.substring(0, 16) : ''}
                        onChange={e => setNewVital({ ...newVital, date: new Date(e.target.value).toISOString() })}
                        required
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="ضغط انقباضي (Systolic)"
                            type="number"
                            required
                            value={newVital.bloodPressure?.systolic}
                            onChange={e => setNewVital({ ...newVital, bloodPressure: { ...newVital.bloodPressure!, systolic: parseInt(e.target.value) || 0 } })}
                        />
                        <Input
                            label="ضغط انبساطي (Diastolic)"
                            type="number"
                            required
                            value={newVital.bloodPressure?.diastolic}
                            onChange={e => setNewVital({ ...newVital, bloodPressure: { ...newVital.bloodPressure!, diastolic: parseInt(e.target.value) || 0 } })}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">نوع قياس السكر *</label>
                            <select
                                className="w-full rounded-lg border border-gray-300 p-2 focus:ring-2 focus:ring-primary-500 outline-none"
                                value={newVital.glucoseType}
                                onChange={e => setNewVital({ ...newVital, glucoseType: e.target.value as any })}
                                required
                            >
                                <option value="صائم">صائم (Fasting)</option>
                                <option value="بعد الأكل">بعد الأكل (After Eating)</option>
                                <option value="عشوائي">عشوائي (Random)</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="الوزن (kg) *"
                            type="number"
                            required
                            placeholder="0.0"
                            value={newVital.weight || ''}
                            onChange={e => setNewVital({ ...newVital, weight: parseFloat(e.target.value) || undefined })}
                        />
                        <Input
                            label="الطول (cm)"
                            type="number"
                            placeholder="175"
                            value={newVital.height || ''}
                            onChange={e => setNewVital({ ...newVital, height: parseInt(e.target.value) || undefined })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="السكر (mg/dL) *"
                            type="number"
                            required
                            placeholder="0"
                            value={newVital.glucose || ''}
                            onChange={e => setNewVital({ ...newVital, glucose: parseInt(e.target.value) || undefined })}
                        />
                        <Input
                            label="النبض (bpm)"
                            type="number"
                            value={newVital.heartRate}
                            onChange={e => setNewVital({ ...newVital, heartRate: parseInt(e.target.value) || 0 })}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <Input
                            label="الحرارة (C)"
                            type="number"
                            step="0.1"
                            value={newVital.temperature}
                            onChange={e => setNewVital({ ...newVital, temperature: parseFloat(e.target.value) || 0 })}
                        />
                    </div>

                    <div className="pt-2">
                        <Button type="submit" className="w-full h-12 text-lg">حفظ القراءة</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};
