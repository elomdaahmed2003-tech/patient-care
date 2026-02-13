import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Card } from '../components/ui/Card';

const ContactUs = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate submission
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-16 transition-colors duration-300" dir="rtl">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4">تواصل معنا</h1>
                <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                    نحن هنا لمساعدتكم. في حال وجود أي استفسار أو مشكلة تقنية، لا تترددوا في الاتصال بنا.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contact Info */}
                <div className="lg:col-span-1">
                    <Card className="h-full p-8 bg-primary-600 border-none text-white flex flex-col">
                        <h3 className="text-xl font-bold mb-8">معلومات التواصل</h3>
                        <div className="flex-1 flex flex-col justify-center space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm opacity-70">البريد الإلكتروني</p>
                                    <a href="mailto:wathqqcare@gmail.com" className="text-lg font-bold hover:underline">wathqqcare@gmail.com</a>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm opacity-70">رقم الهاتف</p>
                                    <p className="text-lg font-bold" dir="ltr">+20122757496</p>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                    <Card className="p-8">
                        {isSubmitted ? (
                            <div className="text-center py-12 animate-in zoom-in duration-300">
                                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">تم الإرسال بنجاح!</h3>
                                <p className="text-gray-500 dark:text-gray-400">سنقوم بالرد عليكم في أقرب وقت ممكن عبر البريد الإلكتروني.</p>
                                <Button
                                    variant="outline"
                                    className="mt-8"
                                    onClick={() => setIsSubmitted(false)}
                                >
                                    إرسال رسالة أخرى
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input label="الاسم" placeholder="أدخل اسمك الكامل" required />
                                    <Input label="البريد الإلكتروني" type="email" placeholder="email@example.com" required />
                                </div>
                                <Input label="الموضوع" placeholder="كيف يمكننا مساعدتك؟" required />
                                <Textarea
                                    label="الرسالة"
                                    placeholder="اكتب رسالتك هنا..."
                                    className="min-h-[150px] dark:bg-[#1e293b] dark:text-white dark:border-gray-700"
                                    required
                                />
                                <Button type="submit" className="w-full sm:w-auto px-12 h-14 text-lg">
                                    <Send className="ml-2 w-5 h-5" />
                                    إرسال الرسالة
                                </Button>
                            </form>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
