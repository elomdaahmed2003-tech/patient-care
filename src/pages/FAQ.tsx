import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const questions = [
        {
            q: "كيف يمكنني مسح رمز الـ QR الخاص بي؟",
            a: "يمكنك مسح الرمز من خلال الضغط على زر 'دخول بمسح الـ QR' في الصفحة الرئيسية واستخدام كاميرا هاتفك، أو باستخدام أي تطبيق ماسح ضوئي خارجي سيوجهك مباشرة لملفك الطبي بعد إدخال رمز PIN."
        },
        {
            q: "كيف يمكنني إضافة أو تعديل أدويتي؟",
            a: "بمجرد الدخول إلى ملفك الطبي عبر الـ QR ورمز PIN، انتقل إلى علامة التبويب 'أدويتي'. هناك يمكنك مراجعة أدويتك الحالية، وفي حال رغبتك في إضافة دواء جديد يرجى مراجعة طبيبك المختص لتحديث السجل."
        },
        {
            q: "هل بياناتي الطبية آمنة؟",
            a: "نعم، بياناتك مشفرة تماماً ومخزنة بشكل آمن. لا يمكن لأي شخص الوصول إليها إلا بمسح الرمز الفيزيائي للـ QR ومعرفة رمز PIN الخاص بك، مما يوفر حاجزين للأمان."
        }
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 py-16 transition-colors duration-300" dir="rtl">
            <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4 text-center">الأسئلة الشائعة</h1>
            <p className="text-gray-500 dark:text-gray-400 text-center mb-12 text-lg">كل ما تحتاج لمعرفته حول استخدام منصة صحتي</p>

            <div className="space-y-4">
                {questions.map((item, idx) => (
                    <div
                        key={idx}
                        className="bg-white dark:bg-[#1e293b] rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-md transition-all"
                    >
                        <button
                            className="w-full px-6 py-5 flex items-center justify-between text-right"
                            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                        >
                            <span className="text-lg font-bold text-gray-800 dark:text-gray-100">{item.q}</span>
                            {openIndex === idx ?
                                <ChevronUp className="w-5 h-5 text-primary-500" /> :
                                <ChevronDown className="w-5 h-5 text-gray-400" />
                            }
                        </button>
                        {openIndex === idx && (
                            <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed animate-in slide-in-from-top-2 duration-300">
                                {item.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;
