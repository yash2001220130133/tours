import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Chrome as Google, Apple, Quote } from 'lucide-react';
import { loginUser } from '../api/services';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await loginUser({ email, password });
            if (response.data.success) {
                localStorage.setItem('token', response.data.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.data.user));
                navigate('/admin/home-banner');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen w-full overflow-hidden font-sans">
            <div className="hidden lg:relative lg:flex lg:w-1/2 flex-col justify-center px-12 xl:px-24 bg-gradient-to-br from-[#4f5b50] via-[#4f5b50] to-[#a8d08e]">
                <div className="absolute inset-0 bg-[#4f5b50]/40 backdrop-blur-[2px]"></div>

                <div className="relative z-10 text-white max-w-lg">
                    <h2 className="text-4xl font-bold leading-tight mb-8">
                        <div className="flex items-center justify-start gap-2 px-28">
                            <img src="https://res.cloudinary.com/df6zfllcw/image/upload/v1770807345/Grey_Logo_PNG_1_uztzu7.png" alt="Tours Logo" className="h-20 mb-6" />
                        </div>
                        <div className="text-start">Wild Northern Journey</div>


                    </h2>

                    <div className="mb-12">
                        <Quote className="text-[#a8d08e] mb-4 rotate-180" size={32} />
                        <p className="text-xl font-medium mb-6 italic">
                            "Come and experience the Canadian Rockies the way they were meant to be seen. From toweringpeaks to turquoise lakes, we take you beyond the ordinary and into nature at its most breathtaking"
                        </p>

                    </div>
                </div>
            </div>
            {/* Left Side - Login Form */}
            <div className="flex w-full flex-col justify-center px-8 sm:px-16 lg:w-1/2 xl:px-24 bg-white">
                <div className="mx-auto w-full max-w-md">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back!</h1>
                        {/* <p className="text-gray-500">Sign in to access your dashboard and continue optimizing your QA process.</p> */}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                                    <Mail size={18} />
                                </span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-gray-900 placeholder-gray-400 focus:border-[#4f5b50] focus:outline-none focus:ring-1 focus:ring-[#4f5b50] transition-colors"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                                    <Lock size={18} />
                                </span>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-10 text-gray-900 placeholder-gray-400 focus:border-[#4f5b50] focus:outline-none focus:ring-1 focus:ring-[#4f5b50] transition-colors"
                                    placeholder="Enter your password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <div className="mt-2 text-right">
                                <button type="button" className="text-sm font-semibold text-[#4f5b50] hover:text-[#a8d08e] transition-colors">
                                    Forgot Password?
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-[#4f5b50] py-3 text-sm font-semibold text-white transition-all hover:bg-[#3d463e] focus:outline-none focus:ring-2 focus:ring-[#4f5b50] focus:ring-offset-2 disabled:opacity-70"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>




                </div>
            </div>

            {/* Right Side - Branding/Testimonial */}

        </div>
    );
};

export default Login;
