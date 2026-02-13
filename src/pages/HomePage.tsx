import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, QrCode, Smartphone, ShieldCheck, Zap, Pill, Activity, FileHeart, ChevronDown, ChevronUp, Rocket, Eye, Globe, Heart, Lock } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const HomePage = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <div className="space-y-0 pb-0 overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-[#1e3a8a] via-[#2563eb] to-[#60a5fa] text-white pt-16 lg:pt-32 pb-24 lg:pb-52 overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

                <div className="relative container-custom grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-right space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
                        <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-white text-sm font-black shadow-lg animate-pulse">
                                <Rocket className="w-4 h-4" />
                                <span>إطلاق تجريبي (Beta)</span>
                            </div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-bold">
                                كن من أوائل المستخدمين اليوم
                            </div>
                        </div>
                        <h1 className="text-white drop-shadow-md">
                            سجل الآن للوصول إلى <br />
                            <span className="text-accent">سجلاتك الطبية الذكية</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                            نظام متكامل لإدارة سجلاتك الصحية بسهولة وأمان. احصل على رمز QR وتابع حالتك في أي وقت.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link to="/register">
                                <Button size="lg" className="w-full sm:w-auto font-black shadow-premium">
                                    <UserPlus className="ml-2 h-5 w-5" />
                                    تسجيل مريض جديد
                                </Button>
                            </Link>
                            <Link to="/scan">
                                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10 backdrop-blur-md font-black">
                                    <QrCode className="ml-2 h-5 w-5" />
                                    دخول بمسح الـ QR
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="hidden lg:block relative lg:mr-12 animate-in fade-in zoom-in duration-1000 delay-300">
                        <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
                        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
                            <div className="bg-slate-900 rounded-[24px] overflow-hidden border-8 border-slate-800 shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800"
                                    alt="Medical Interface Mockup"
                                    className="w-full h-auto opacity-90"
                                />
                            </div>
                            <div className="absolute -bottom-10 -right-10 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-premium border border-slate-100 dark:border-slate-700 animate-bounce transition-all duration-[3000ms]">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                        <Activity className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold">الحالة الصحية</p>
                                        <p className="text-lg font-black text-slate-900 dark:text-white">مستقرة تماماً</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute -bottom-1 w-full h-24 bg-white clip-path-hero"></div>
            </section>

            {/* Security & Infrastructure Section */}
            <section className="relative z-10 -mt-20 container-custom">
                <div className="bg-white dark:bg-slate-800 rounded-card shadow-premium p-10 md:p-14 border border-slate-100 dark:border-slate-700">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <div className="w-16 h-16 bg-primary-50 dark:bg-primary-900/20 text-primary-600 rounded-2xl flex items-center justify-center shadow-soft">
                                <Lock className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">الأمان ليس مجرد ميزة، <br /><span className="text-primary-600">بل هو الأساس.</span></h2>
                            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">
                                نحن في "صحي" نضع خصوصيتك فوق كل اعتبار. نستخدم أحدث تقنيات التشفير لضمان أن بياناتك الطبية ملك لك وحدك، ولا يمكن لأي جهة الوصول إليها دون إذن مباشر منك عبر مسح الرمز.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    { text: "تشفير AES-256 للبيانات الحساسة", icon: ShieldCheck },
                                    { text: "تخزين سحابي معزول لكل مستخدم", icon: Zap },
                                    { text: "لا يتم مشاركة بياناتك مع أي جهات خارجية", icon: Eye }
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-100 font-bold">
                                        <item.icon className="w-5 h-5 text-green-500" />
                                        {item.text}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { title: "خصوصية كاملة", icon: ShieldCheck, color: "bg-blue-50 text-blue-600" },
                                { title: "تقنية QR", icon: QrCode, color: "bg-accent/10 text-accent" },
                                { title: "وصول سريع", icon: Zap, color: "bg-purple-50 text-purple-600" },
                                { title: "دعم الطوارئ", icon: Activity, color: "bg-red-50 text-red-600" }
                            ].map((card, i) => (
                                <div key={i} className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 text-center hover:shadow-soft transition-all cursor-default">
                                    <div className={`w-12 h-12 ${card.color} rounded-xl mx-auto mb-4 flex items-center justify-center`}>
                                        <card.icon className="w-6 h-6" />
                                    </div>
                                    <h4 className="font-black text-slate-900 dark:text-white text-sm">{card.title}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section-spacing container-custom">
                <div className="text-center mb-20 space-y-4">
                    <h2 className="text-slate-900 dark:text-white">كيف يعمل <span className="text-primary-600">نظام صحتي</span>؟</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">ثلاث خطوات بسيطة تضمن لك ملفاً طبياً رقمياً متكاملاً</p>
                </div>

                <div className="grid md:grid-cols-3 gap-12 lg:gap-20 relative">
                    {/* Connecting line (Desktop) */}
                    <div className="hidden md:block absolute top-1/4 left-1/4 right-1/4 h-0.5 border-t-2 border-dashed border-slate-200 -z-10"></div>

                    {[
                        { icon: UserPlus, title: "سجل مرة واحدة", desc: "املأ بياناتك الشخصية والطبية في نموذج تسجيل آمن وسهل لإنشاء ملفك." },
                        { icon: QrCode, title: "احصل على الـ QR", desc: "احصل على رمز QR فريد لسجلك الطبي يمكنك طباعته أو حفظه على هاتفك." },
                        { icon: Smartphone, title: "الوصول اللحظي", desc: "امسح الرمز في أي وقت وأي مكان للوصول الفوري لكل تفاصيل ملفك الطبي." }
                    ].map((step, idx) => (
                        <div key={idx} className="relative text-center group">
                            <div className="mb-10 inline-block relative">
                                <div className="absolute -top-4 -right-4 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-black text-lg shadow-lg z-20">
                                    {idx + 1}
                                </div>
                                <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 text-primary-600 rounded-button flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3">
                                    <step.icon className="w-10 h-10" />
                                </div>
                            </div>
                            <h3 className="text-slate-900 dark:text-white mb-4">{step.title}</h3>
                            <p className="text-slate-500 leading-relaxed font-medium">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features Grid */}
            <section className="section-spacing bg-slate-50 dark:bg-slate-900/50">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div className="space-y-4 max-w-2xl">
                            <h2 className="text-slate-900 dark:text-white mb-2">مميزات جعلت <span className="text-primary-600">صحتي</span> الخيار الأول</h2>
                            <p className="text-slate-500 text-lg font-medium">كل ما تحتاجه لإدارة صحتك في مكان واحد بواجهة ذكية وعصرية.</p>
                        </div>
                        <Button variant="outline" className="font-bold border-slate-200 text-slate-600 hover:bg-white shadow-sm">مشاهدة جميع المميزات</Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: ShieldCheck, title: "أمان فائق", desc: "تشفير كامل لبياناتك الصحية وحمايتها بأعلى معايير الخصوصية العالمية." },
                            { icon: Activity, title: "تتبع العلامات", desc: "سجل وتابع الضغط والسكر والوزن مع رسوم بيانية دقيقة لحالتك." },
                            { icon: Pill, title: "جدولة الأدوية", desc: "تذكيرات ذكية بمواعيد أدويتك وجرعاتك اليومية لتجنب أي تأخير." },
                            { icon: FileHeart, title: "ملف الطوارئ", desc: "وصول سريع لأهم بياناتك في حالات الطوارئ لإنقاذ الأرواح بسرعة." },
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-white dark:bg-slate-800 p-10 rounded-card shadow-soft hover:shadow-premium hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-blue-100 flex flex-col h-full group">
                                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 text-primary-600 rounded-xl flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform">
                                    <feature.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-slate-900 dark:text-white mb-4 font-black">{feature.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 mb-6 flex-grow leading-relaxed font-medium">
                                    {feature.desc}
                                </p>
                                <div className="text-primary-600 font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    اكتشف المزيد
                                    <span>←</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision & Journey Section */}
            <section className="section-spacing container-custom">
                <div className="bg-primary-900 text-white rounded-[40px] p-12 md:p-20 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-400 opacity-10 rounded-full -ml-32 -mb-32 blur-3xl"></div>

                    <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-accent text-xs font-black uppercase tracking-widest">
                                رحلتنا ورؤيتنا
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black leading-tight text-white">لماذا قمنا ببناء <br /><span className="text-accent underline decoration-4 underline-offset-8">منصة صحي</span>؟</h2>
                            <p className="text-lg text-blue-100 font-medium leading-loose opacity-90">
                                "بدأنا 'صحي' لإيماننا بأن لكل إنسان الحق في امتلاك سجلاته الطبية والوصول إليها في أي وقت وأي مكان. في حالات الطوارئ، الثواني تفرق، وسجلك الطبي هو مفتاح النجاة."
                            </p>
                            <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center font-black text-2xl text-primary-900 shadow-xl ring-4 ring-white/10">
                                    S
                                </div>
                                <div>
                                    <h4 className="text-xl font-black text-white">فريق صحي</h4>
                                    <p className="text-blue-200 font-bold text-sm">مستقبل الرعاية الصحية الذكية في مصر</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            {[
                                { title: "مرحلة التطوير الأولى", desc: "نحن حالياً في مرحلة الإطلاق التجريبي (Beta). نبني المنصة خطوة بخطوة بالتعاون مع أول مستخدمينا.", icon: Rocket },
                                { title: "نظام مفتوح وقابل للربط", desc: "رؤيتنا هي الربط الكامل مع كافة المنشآت الطبية لتوفير تجربة صحية موحدة.", icon: Globe },
                                { title: "بكل حب من مصر", desc: "فخورون بأن المنصة تم تطويرها بالكامل بأيادٍ مصرية لخدمة المجتمع العربي.", icon: Heart }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-6 p-8 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all group">
                                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                                        <item.icon className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black text-white mb-2">{item.title}</h4>
                                        <p className="text-blue-100/70 font-medium leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-spacing bg-white dark:bg-slate-900">
                <div className="max-w-3xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-slate-900 dark:text-white mb-4">الأسئلة الشائعة</h2>
                        <p className="text-slate-500 font-medium">كل ما تريد معرفته عن كيفية استخدام نظام صحتي</p>
                    </div>
                    <div className="space-y-4">
                        {[
                            { q: "كيف أحصل على رمز QR الخاص بي؟", a: "بمجرد الانتهاء من عملية التسجيل وإدخال بياناتك، سيقوم النظام تلقائياً بتوليد رمز QR فريد خاص بملفك الطبي. يمكنك تحميله كصورة على هاتفك أو طباعته كبطاقة." },
                            { q: "هل بياناتي الصحية آمنة بالكامل؟", a: "نعم، نستخدم أعلى بروتوكولات التشفير (AES-256) لحماية بياناتك. لا يمكن لأحد الوصول لبياناتك التفصيلية سوى بالمسح المباشر لرمزك أو بتخويل منك." },
                            { q: "هل يمكنني تحديث بياناتي بعد التسجيل؟", a: "نعم، يمكنك الدخول لملفك وتعديل بيانات الاتصال، الأدوية الحالية، أو أي معلومات أخرى في أي وقت لضمان دقة ملفك." },
                            { q: "ماذا أفعل في حالة فقدان رمز الـ QR؟", a: "يمكنك دائماً استعادة الرمز عبر الدخول لنظامنا ببيانات بريدك الإلكتروني والرمز السري (PIN) الذي تم استخدامه عند التسجيل." }
                        ].map((faq, i) => (
                            <div key={i} className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-6 text-right bg-white dark:bg-slate-800 hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-black text-slate-900 dark:text-white text-lg">{faq.q}</span>
                                    {openFaq === i ? <ChevronUp className="w-5 h-5 text-primary-600" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                                </button>
                                {openFaq === i && (
                                    <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 leading-loose font-medium animate-in slide-in-from-top-4 duration-300">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative overflow-hidden bg-primary-700 py-24 lg:py-32">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

                <div className="relative container-custom text-center space-y-10 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                    <h2 className="text-white">
                        جاهز لتأمين <span className="text-accent underline decoration-4 underline-offset-8">مستقبلك الصحي</span>؟
                    </h2>
                    <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto font-medium">
                        انضم لآلاف المرضى الذين يثقون بنا لإدارة سجلاتك الطبية بأمان.
                    </p>
                    <div className="flex flex-col items-center gap-6">
                        <Link to="/register">
                            <Button
                                size="lg"
                                className="px-12 py-8 text-2xl font-black bg-white text-primary-700 hover:bg-blue-50 transform hover:scale-105 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                            >
                                اشترك الآن مجاناً
                                <Zap className="mr-3 h-6 w-6" />
                            </Button>
                        </Link>
                        <p className="text-blue-200 text-sm font-black tracking-[0.2em] uppercase flex items-center justify-center gap-2">
                            <span>صنع بكل حب في مصر</span>
                            <Heart className="w-4 h-4 text-red-400 fill-current" />
                            <span>متاح حالياً للاستخدام التجريبي</span>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};
