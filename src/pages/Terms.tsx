

const Terms = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 bg-white dark:bg-[#1e293b] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 my-8 transition-colors duration-300" dir="rtl">
            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-8 border-b pb-4 border-gray-100 dark:border-gray-800">الشروط والأحكام</h1>

            <section className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                    باستخدامك لمنصة <strong>صحتي</strong>، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية.
                </p>

                <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mt-8">إخلاء مسؤولية طبي هام</h2>
                <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-xl border border-red-100 dark:border-red-800 font-bold">
                    هذا التطبيق مخصص لمتابعة وتنظيم السجلات الطبية الشخصية فقط. لا يعتبر هذا التطبيق بديلاً عن الاستشارة الطبية المتخصصة، ولا يجب الاعتماد عليه في الحالات الطارئة التي تستدعي زيارة المستشفى فوراً.
                </div>

                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-8">مسؤولية المستخدم</h2>
                <p>
                    يتحقق المستخدم من صحة البيانات المدخلة في النظام. المنصة غير مسؤولة عن أي أخطاء طبية ناتجة عن إدخال بيانات خاطئة من قبل المستخدم أو الطبيب.
                </p>

                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-8">الحسابات والأمان</h2>
                <p>
                    أنت مسؤول عن الحفاظ على سرية رمز الـ QR ورمز PIN الخاص بك. أنت توافق على إخطارنا فوراً بأي استخدام غير مصرح به لملفك الطبي.
                </p>

                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-8">التعديلات على الخدمة</h2>
                <p>
                    نحتفظ بالحق في تعديل أو إيقاف الخدمة في أي وقت دون إشعار مسبق، مع ضمان الحفاظ على بياناتك الشخصية وفقاً لسياسة الخصوصية.
                </p>
            </section>
        </div>
    );
};

export default Terms;
