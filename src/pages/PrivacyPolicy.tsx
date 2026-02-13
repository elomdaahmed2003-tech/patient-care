

const PrivacyPolicy = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 bg-white dark:bg-[#1e293b] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 my-8 transition-colors duration-300" dir="rtl">
            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-8 border-b pb-4 border-gray-100 dark:border-gray-800">سياسة الخصوصية</h1>

            <section className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                    في <strong>صحتي</strong>، نولي أهمية قصوى لخصوصية بياناتك الطبية. تم تصميم نظامنا لضمان أعلى مستويات الأمان والسرية.
                </p>

                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-8">حماية البيانات وتشفيرها</h2>
                <p>
                    يتم تشفير جميع السجلات الطبية والبيانات الشخصية باستخدام تقنيات تشفير متطورة. لا يمكن الوصول إلى بياناتك إلا من خلال رمز الـ QR الخاص بك ورمز PIN الشخصي الذي تحدده أنت.
                </p>

                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-8">الوصول إلى المعلومات</h2>
                <p>
                    أنت الوحيد الذي يتحكم في من يمكنه رؤية ملفك الطبي. عند مسح رمز الـ QR، يتم طلب رمز PIN لفتح البيانات. ننصح بعدم مشاركة رمز PIN الخاص بك مع أي شخص غير موثوق.
                </p>

                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-8">استخدام البيانات</h2>
                <p>
                    تُستخدم بياناتك فقط للأغراض الطبية لتحسين جودة الرعاية الصحية المقدمة لك. نحن لا نقوم ببيع أو مشاركة بياناتك مع أي أطراف ثالثة لأغراض تسويقية.
                </p>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 mt-12 text-sm">
                    تاريخ آخر تحديث: 12 فبراير 2026
                </div>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
