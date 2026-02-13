import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { WifiOff } from 'lucide-react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { ScanPage } from './pages/ScanPage';
import { PatientPortal } from './pages/PatientPortal';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import FAQ from './pages/FAQ';
import ContactUs from './pages/ContactUs';
import { initializeDB } from './utils/storage';
import { ThemeProvider } from './context/ThemeContext';

// Initialize mock database
initializeDB();

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

function App() {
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

    return (
        <ThemeProvider>
            {isOffline && (
                <div className="fixed top-0 left-0 right-0 z-[100] bg-amber-500 text-white text-[10px] md:text-sm font-bold py-1.5 px-4 flex items-center justify-center gap-2 animate-in fade-in slide-in-from-top duration-300">
                    <WifiOff className="w-3 h-3 md:w-4 md:h-4" />
                    <span>أنت تعمل حالياً بدون اتصال - يتم عرض البيانات المخزنة مؤقتاً</span>
                </div>
            )}
            <BrowserRouter>
                <ScrollToTop />
                <Routes>
                    {/* Public Routes with Main Layout */}
                    <Route path="/" element={<Layout />}>
                        <Route index element={<HomePage />} />
                        <Route path="register" element={<RegisterPage />} />
                        <Route path="scan" element={<ScanPage />} />
                        <Route path="privacy" element={<PrivacyPolicy />} />
                        <Route path="terms" element={<Terms />} />
                        <Route path="faq" element={<FAQ />} />
                        <Route path="contact" element={<ContactUs />} />
                    </Route>

                    {/* Standalone Patient Portal (No Layout) */}
                    <Route path="/patient-portal/:patientId" element={<PatientPortal />} />

                    {/* Fallback & Redirects for removed admin routes */}
                    <Route path="/admin/*" element={<Navigate to="/" replace />} />
                    <Route path="/dashboard/*" element={<Navigate to="/" replace />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
