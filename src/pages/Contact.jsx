"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Phone,
    Mail,
    Instagram,
    Facebook,
    Send,
    CheckCircle,
    Clock,
    Check,
    Compass,
    ArrowRight,
    MapPin,
    Mountain
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';


const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
        agree: false
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.agree) {
            alert("Please agree to the terms and conditions.");
            return;
        }
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '', agree: false });
        setTimeout(() => setSubmitStatus(null), 5000);
    };

    const contactDetails = [
        { icon: Phone, title: 'Phone / WhatsApp', value: '+1 (587) 897-5970', link: 'tel:+15878975970', color: 'bg-[var(--color-primary)]/5' },
        { icon: Mail, title: 'Email', value: 'info@wildnorthernjourney.com', link: 'mailto:info@wildnorthernjourney.com', color: 'bg-amber-50' },
        { icon: Instagram, title: 'Instagram', value: '@wildnorthernjourney', link: 'https://instagram.com/wildnorthernjourney', color: 'bg-rose-50' },
        { icon: Facebook, title: 'Facebook', value: '@wildnorthernjourneytours', link: 'https://facebook.com/wildnorthernjourneytours', color: 'bg-indigo-50' }
    ];

    return (
        <div className="min-h-screen bg-[#fbfdfc] relative overflow-hidden font-primary">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
                <div className="absolute -top-20 -right-20 w-[800px] h-[800px] bg-[var(--color-primary-light)] rounded-full mix-blend-multiply filter blur-[100px] opacity-40" />
                <div className="absolute top-40 -left-20 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-[120px] opacity-10" />
                <div className="absolute bottom-40 right-40 w-[500px] h-[500px] bg-amber-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-20" />
            </div>

            <PageHero
                tag="Get In Touch"
                heading={
                    <>
                        We want to hear <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 italic font-serif font-light lowercase">
                            from you
                        </span>
                    </>
                }
                subheading="Ready to explore the wild beauty of Alberta? Whether you already have a destination in mind or are starting to dream, we're here to help you every step of the way."
                image="https://res.cloudinary.com/df6zfllcw/image/upload/v1770459347/about3image_ohsq95.avif"
                Icon={Compass}
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10 py-24">
                {/* Contact Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-start">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <SectionHeading
                                tag="Our Presence"
                                title={<>Connection Is The <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Heart Of Travel</span></>}
                                align="left"
                            />
                            <p className="text-gray-500 text-lg font-medium leading-relaxed max-w-lg">
                                Have questions about a specific tour or need a custom itinerary? Our local experts are ready to assist you.
                            </p>

                            <div className="flex items-center gap-4 pt-8">
                                <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center text-[var(--color-primary)] border border-gray-100">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-[var(--color-primary)] uppercase tracking-widest">Fast Response Time</p>
                                    <p className="text-gray-400 font-bold text-sm">Typical reply within 12 hours</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {contactDetails.map((item, idx) => (
                            <motion.a
                                key={idx}
                                href={item.link}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1, duration: 0.6 }}
                                className="group relative bg-white p-8 rounded-[3rem] border border-[var(--color-primary)]/5 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.06)] hover:shadow-[0_30px_70px_-10px_rgba(0,0,0,0.12)] transition-all duration-500 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-primary-light)]/5 rounded-bl-full transform translate-x-12 -translate-y-12 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />

                                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-sm border border-white/50`}>
                                    <item.icon className="text-[var(--color-primary)]" size={24} />
                                </div>
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-[var(--color-primary-light)] mb-1">{item.title}</h4>
                                <p className="text-[15px] font-black text-[var(--color-primary)] break-words">{item.value}</p>
                                <ArrowRight className="absolute bottom-8 right-8 w-5 h-5 text-gray-200 group-hover:text-[var(--color-primary)] group-hover:translate-x-1 transition-all" />
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Form Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid lg:grid-cols-12 gap-0 bg-white rounded-[4rem] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.08)] overflow-hidden border border-white/50"
                >
                    {/* Left: Branding Sidebar */}
                    <div className="lg:col-span-5 bg-[var(--color-primary)] p-12 lg:p-20 flex flex-col justify-between text-white relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] opacity-90" />

                        <div className="relative z-10">
                            <h2 className="text-4xl font-black mb-8 tracking-tighter leading-none">
                                Request Your <br />
                                <span className="text-[var(--color-primary-light)]">Adventure</span>
                            </h2>
                            <p className="text-white/80 text-lg font-medium leading-relaxed mb-12">
                                Every legendary journey starts with a simple conversation. Let's craft yours.
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                                        <Check size={18} className="text-[var(--color-primary-light)]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">Personal Consultation</h4>
                                        <p className="text-white/60 text-xs mt-1">Direct contact with a local mountain guide.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                                        <Check size={18} className="text-[var(--color-primary-light)]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">Custom Tailoring</h4>
                                        <p className="text-white/60 text-xs mt-1">Flexible itineraries designed around your pace.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 mt-16 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                            <p className="text-[10px] font-black tracking-[0.3em] text-[var(--color-primary-light)] uppercase">Eco-Conscious Travel</p>
                            <p className="text-[13px] text-white/70 mt-3 italic leading-relaxed">"We believe in leaving tracks only in your memories, never in the habitats we explore."</p>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="lg:col-span-7 p-12 lg:p-20 bg-white">
                        <AnimatePresence>
                            {submitStatus === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mb-12 p-8 bg-green-50 border border-green-100 rounded-[2.5rem] flex items-center gap-6"
                                >
                                    <div className="w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-200">
                                        <CheckCircle size={32} />
                                    </div>
                                    <div>
                                        <p className="text-green-900 font-black text-xl tracking-tight">Request Received!</p>
                                        <p className="text-green-700/80 text-sm font-medium">One of our local guides will reach out to you within 12 hours.</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <form onSubmit={handleSubmit} className="space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="relative group">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-primary-light)] mb-2 block transition-colors group-focus-within:text-[var(--color-primary)]">Your Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full py-4 bg-transparent border-b-2 border-gray-100 focus:border-[var(--color-primary)] transition-all outline-none text-[var(--color-primary)] font-black text-lg placeholder:text-gray-200"
                                        placeholder="Tanu Singh"
                                    />
                                </div>
                                <div className="relative group">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-primary-light)] mb-2 block transition-colors group-focus-within:text-[var(--color-primary)]">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full py-4 bg-transparent border-b-2 border-gray-100 focus:border-[var(--color-primary)] transition-all outline-none text-[var(--color-primary)] font-black text-lg placeholder:text-gray-200"
                                        placeholder="hello@example.com"
                                    />
                                </div>
                            </div>

                            <div className="relative group">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-primary-light)] mb-2 block">Phone / WhatsApp</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full py-4 bg-transparent border-b-2 border-gray-100 focus:border-[var(--color-primary)] transition-all outline-none text-[var(--color-primary)] font-black text-lg placeholder:text-gray-200"
                                    placeholder="+1 (587) 000-0000"
                                />
                            </div>

                            <div className="relative group">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-primary-light)] mb-2 block">Describe Your Dream Tour</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full py-4 bg-transparent border-b-2 border-gray-100 focus:border-[var(--color-primary)] transition-all outline-none text-[var(--color-primary)] font-black text-lg placeholder:text-gray-200 resize-none"
                                    placeholder="I'm looking for a private 3-day experience in Yoho..."
                                />
                            </div>

                            <div className="flex items-center gap-5 py-2">
                                <input
                                    id="agree"
                                    name="agree"
                                    type="checkbox"
                                    checked={formData.agree}
                                    onChange={handleChange}
                                    required
                                    className="h-7 w-7 border-2 border-[var(--color-primary)]/10 rounded-xl checked:bg-[var(--color-primary)] focus:ring-0 transition-all cursor-pointer appearance-none relative after:content-['✓'] after:absolute after:inset-0 after:flex after:items-center after:justify-center after:text-white after:opacity-0 checked:after:opacity-100"
                                />
                                <label htmlFor="agree" className="text-sm text-gray-400 font-bold leading-relaxed">
                                    Agree to the <span className="text-[var(--color-primary)] underline underline-offset-4 decoration-[var(--color-primary-light)]/30 hover:decoration-[var(--color-primary-light)] transition-all">terms & data protection policy</span>.
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full group relative h-20 bg-[var(--color-primary)] text-white font-black rounded-3xl text-sm uppercase tracking-[0.4em] overflow-hidden shadow-2xl active:scale-[0.98] transition-all"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                <div className="relative z-10 flex items-center justify-center gap-4">
                                    {isSubmitting ? (
                                        <div className="w-7 h-7 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <span>Send Message</span>
                                            <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </>
                                    )}
                                </div>
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>

            <style jsx>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </div>
    );
};

export default Contact;