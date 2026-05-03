import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, ArrowLeft, BookOpen } from 'lucide-react';
import Button from '../components/ui/Button';
import useAppStore from '../store/useAppStore';
import { supabase } from '../lib/supabase';

const Register = () => {
    const navigate = useNavigate();
    const { theme } = useAppStore();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('كلمات المرور غير متطابقة');
            setLoading(false);
            return;
        }

        if (formData.password.length < 6) {
            setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
            setLoading(false);
            return;
        }

        try {
            const { data, error: signUpError } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.name,
                    }
                }
            });

            if (signUpError) throw signUpError;

            // Supabase signup successful
            navigate('/home');
        } catch (err) {
            setError(err.message === 'User already registered' ? 'هذا البريد الإلكتروني مسجل مسبقاً' : 'حدث خطأ أثناء إنشاء الحساب');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-noor-bg flex" dir="rtl">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 mb-8 justify-center lg:justify-start">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                            <span className="text-white text-2xl font-bold">نور</span>
                        </div>
                        <span className="text-2xl font-bold text-primary">نور</span>
                    </Link>

                    {/* Header */}
                    <div className="mb-8 text-center lg:text-right">
                        <h1 className="text-3xl font-bold text-noor-text mb-2">إنشاء حساب جديد</h1>
                        <p className="text-noor-muted">انضم إلى مجتمع نور</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-btn text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-noor-text mb-2">
                                الاسم الكامل
                            </label>
                            <div className="relative">
                                <User className="absolute right-3 top-1/2 -translate-y-1/2 text-noor-muted" size={20} />
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="أحمد محمد"
                                    className="w-full pe-10 ps-4 py-3 bg-noor-card border border-noor-border rounded-btn focus:outline-none focus:ring-2 focus:ring-primary text-noor-text placeholder-noor-muted"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-noor-text mb-2">
                                البريد الإلكتروني
                            </label>
                            <div className="relative">
                                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-noor-muted" size={20} />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="example@email.com"
                                    className="w-full pe-10 ps-4 py-3 bg-noor-card border border-noor-border rounded-btn focus:outline-none focus:ring-2 focus:ring-primary text-noor-text placeholder-noor-muted"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-noor-text mb-2">
                                كلمة المرور
                            </label>
                            <div className="relative">
                                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-noor-muted" size={20} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full pe-10 ps-12 py-3 bg-noor-card border border-noor-border rounded-btn focus:outline-none focus:ring-2 focus:ring-primary text-noor-text placeholder-noor-muted"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-noor-muted hover:text-noor-text"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-noor-text mb-2">
                                تأكيد كلمة المرور
                            </label>
                            <div className="relative">
                                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-noor-muted" size={20} />
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full pe-10 ps-12 py-3 bg-noor-card border border-noor-border rounded-btn focus:outline-none focus:ring-2 focus:ring-primary text-noor-text placeholder-noor-muted"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-noor-muted hover:text-noor-text"
                                >
                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Terms */}
                        <label className="flex items-start gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                className="w-4 h-4 mt-1 rounded border-noor-border bg-noor-card text-primary focus:ring-primary"
                                required
                            />
                            <span className="text-sm text-noor-muted">
                                أوافق على{' '}
                                <Link to="/terms" className="text-primary hover:text-primary-light">
                                    شروط الاستخدام
                                </Link>
                                {' '}و{' '}
                                <Link to="/privacy" className="text-primary hover:text-primary-light">
                                    سياسة الخصوصية
                                </Link>
                            </span>
                        </label>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                    جاري إنشاء الحساب...
                                </span>
                            ) : (
                                <>
                                    إنشاء حساب
                                    <ArrowLeft className="me-2" size={20} />
                                </>
                            )}
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="my-6 flex items-center gap-4">
                        <div className="flex-1 h-px bg-noor-border"></div>
                        <span className="text-sm text-noor-muted">أو</span>
                        <div className="flex-1 h-px bg-noor-border"></div>
                    </div>

                    {/* Social Register */}
                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-noor-card border border-noor-border rounded-btn hover:bg-noor-bg-secondary transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            <span className="text-noor-text">التسجيل باستخدام Google</span>
                        </button>
                    </div>

                    {/* Sign In Link */}
                    <p className="mt-8 text-center text-noor-muted">
                        لديك حساب بالفعل؟{' '}
                        <Link to="/login" className="text-primary hover:text-primary-light font-medium">
                            تسجيل الدخول
                        </Link>
                    </p>
                </div>
            </div>

            {/* Right Side - Decorative */}
            <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-accent/20 via-noor-bg-secondary to-primary/20 items-center justify-center p-12">
                <div className="max-w-lg text-center">
                    <div className="mb-8">
                        <BookOpen className="w-24 h-24 text-accent mx-auto" />
                    </div>
                    <h2 className="text-4xl font-bold text-noor-text mb-6">
                        اهلاً بك في تطبيق نور
                    </h2>
                    <p className="quran-text text-2xl text-noor-text/90 leading-loose mb-6">
                        وَقُل رَّبِّ زِدْنِي عِلْمًا
                    </p>
                    <p className="text-noor-muted">
                        سورة طه - الآية ١١٤
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;