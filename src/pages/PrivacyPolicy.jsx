import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, FileText, Mail, Phone, ShieldAlert, CheckCircle, ShieldCheck, Database, Server, Smartphone, ExternalLink, ArrowRight, CreditCard, Cookie } from 'lucide-react';
import PageHero from '../components/PageHero';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-[#fbfdfc] relative overflow-hidden font-primary">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
                <div className="absolute -top-20 -right-20 w-[800px] h-[800px] bg-[var(--color-primary-light)] rounded-full mix-blend-multiply filter blur-[100px] opacity-40" />
                <div className="absolute top-40 -left-20 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-[120px] opacity-10" />
                <div className="absolute bottom-40 right-40 w-[500px] h-[500px] bg-amber-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-20" />
            </div>

            <PageHero
                tag="Legal Information"
                heading={
                    <>
                        Privacy Policy <br />
                        <span className="text-transparent bg-clip-text italic bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 font-serif font-light lowercase">
                            & Data Protection
                        </span>
                    </>
                }
                subheading="Wild Northern Journey Inc. is committed to protecting your privacy and personal information."
                image="https://res.cloudinary.com/df6zfllcw/image/upload/v1770459347/about3image_ohsq95.avif"
                Icon={ShieldAlert}
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10 py-24">
                {/* Intro Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mb-24"
                >
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white border border-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-black uppercase tracking-[0.3em] mb-8 shadow-sm">
                        <ShieldCheck className="w-4 h-4 text-[var(--color-primary-light)]" />
                        Our Privacy Commitment
                    </div>
                    <h2 className="text-5xl font-black text-[var(--color-primary)] leading-[1.1] mb-10">
                        Protection For Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]">Personal Journey</span>
                    </h2>
                    <p className="text-gray-600 text-xl font-medium leading-relaxed border-l-4 border-amber-200 pl-8">
                        Wild Northern Journey Inc., a tour operator based in Calgary, Alberta, Canada, is committed to
                        protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard personal
                        information from visitors to our website and customers who book tours. By using our website or
                        providing personal information, you agree to the practices outlined below.
                    </p>
                </motion.div>

                {/* Section: Information We Collect */}
                <div className="mb-24">
                    <h2 className="text-3xl font-black text-[var(--color-primary)] mb-12 uppercase">Information We Collect</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Database,
                                title: "Information You Provide",
                                desc: "When booking a tour or contacting us, we may collect details such as your name, email address, phone number, billing address, and any specific requests or preferences related to your tour.",
                                color: "bg-blue-50 text-blue-600"
                            },
                            {
                                icon: CreditCard,
                                title: "Payment Information",
                                desc: "Credit card and payment data are securely processed through trusted third-party payment providers. Wild Northern Journey Inc. does not store your credit card information on our servers.",
                                color: "bg-amber-50 text-amber-600"
                            },
                            {
                                icon: Cookie,
                                title: "Cookies and Tracking Tools",
                                desc: "We use cookies and similar technologies to improve your browsing experience, monitor website activity, and understand visitor behavior. This may include data such as IP addresses, device type, browser type, and pages visited. Cookies help us provide a smoother user experience, analyze website traffic, and optimize our services. You may disable cookies through your browser; however, some website features may not function properly without them. Our website also uses Google Analytics to collect and analyze interactions. For more details, refer to Google’s Privacy Policy.",
                                color: "bg-rose-50 text-rose-600"
                            }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-10 rounded-[3rem] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] border border-white/50 group hover:shadow-2xl transition-all duration-500"
                            >
                                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform`}>
                                    <item.icon size={24} />
                                </div>
                                <h4 className="text-xl font-black text-[var(--color-primary)] mb-4">{item.title}</h4>
                                <p className="text-gray-500 font-medium text-base leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-16 items-start">
                    {/* Detailed Content */}
                    <div className="lg:col-span-12 space-y-16">
                        {/* Purpose Section */}
                        <section className="bg-white p-12 rounded-[3.5rem] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.05)] border border-white/50">
                            <h2 className="text-3xl font-black text-[var(--color-primary)] mb-8 lowercase font-serif">purpose of collecting information</h2>
                            <p className="text-gray-600 mb-8 font-semibold text-lg">We collect personal information to:</p>
                            <div className="space-y-8">
                                {[
                                    { title: "Process Bookings and Reservations", desc: "Confirm and manage tour reservations, provide updates, and offer customer support." },
                                    { title: "Process Payments", desc: "Securely handle payments through authorized providers." },
                                    { title: "Enhance Services", desc: "Analyze website usage, visitor behavior, and preferences to improve our offerings." },
                                    { title: "Marketing and Communications", desc: "With your consent, send newsletters, promotions, or tour updates. You can unsubscribe at any time." },
                                    { title: "Privacy Assurance", desc: "We do not sell or share personal information with third parties for marketing purposes." }
                                ].map((point, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/5 flex-shrink-0 flex items-center justify-center text-[var(--color-primary-light)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all">
                                            <CheckCircle size={18} />
                                        </div>
                                        <div>
                                            <h4 className="font-black text-base uppercase tracking-widest text-[var(--color-primary)] mb-2">{point.title}</h4>
                                            <p className="text-[#1a1a2e]/70 font-medium text-lg leading-relaxed">{point.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* When We Collect Info Section */}
                        <section className="space-y-8">
                            <h2 className="text-3xl font-black text-[var(--color-primary)] lowercase font-serif">when we collect information</h2>
                            <p className="text-gray-600 font-semibold text-lg">We collect personal information in the following situations:</p>
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                                        <FileText size={20} />
                                    </div>
                                    <h4 className="text-xl font-black text-[var(--color-primary)] mb-3 uppercase">Booking a Tour</h4>
                                    <p className="text-gray-500 text-base font-medium leading-relaxed">When you make a reservation via our website or other platforms, we collect information necessary to confirm and manage your booking.</p>
                                </div>
                                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-6">
                                        <Mail size={20} />
                                    </div>
                                    <h4 className="text-xl font-black text-[var(--color-primary)] mb-3 uppercase">Contacting Us</h4>
                                    <p className="text-gray-500 text-base font-medium leading-relaxed">When you reach out through email, phone, or website forms, the details you provide are collected to respond effectively.</p>
                                </div>
                            </div>
                        </section>

                        {/* Information Sharing Section */}
                        <section className="bg-gray-50 p-12 rounded-[3.5rem] border border-gray-100">
                            <h2 className="text-3xl font-black text-[var(--color-primary)] mb-8 lowercase font-serif">information sharing</h2>
                            <p className="text-gray-600 mb-8 font-semibold text-lg">We do not sell your personal information. We may share data only when necessary to provide services or comply with legal obligations:</p>
                            <div className="space-y-6">
                                {[
                                    { title: "Trusted Service Providers", desc: "Includes payment processors, website hosting, booking platforms, or IT support. These providers are required to maintain confidentiality and use your data solely to provide their services." },
                                    { title: "Legal Compliance", desc: "To comply with laws, court orders, or lawful government requests." },
                                    { title: "International Transfers", desc: "Some providers may process data outside Canada but are obligated to maintain strict confidentiality and security." }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="mt-1.5 w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
                                        <div>
                                            <h5 className="font-bold text-[var(--color-primary)] text-lg mb-1">{item.title}</h5>
                                            <p className="text-gray-500 text-base leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Security Sections */}
                        <section className="grid sm:grid-cols-2 gap-8 text-left">
                            <div className="p-10 rounded-[3rem] bg-white border border-gray-100 shadow-sm">
                                <h3 className="text-xl font-black text-[var(--color-primary)] mb-4 uppercase">Payment Security</h3>
                                <p className="text-gray-500 text-base font-medium leading-relaxed">All payment details are transmitted securely and processed via trusted third-party providers. While we implement reasonable security measures, no online system can guarantee complete security.</p>
                            </div>
                            <div className="p-10 rounded-[3rem] bg-white border border-gray-100 shadow-sm">
                                <h3 className="text-xl font-black text-[var(--color-primary)] mb-4 uppercase">Security of Personal Information</h3>
                                <p className="text-gray-500 text-base font-medium leading-relaxed">We take appropriate measures to protect your personal data from unauthorized access, disclosure, alteration, or destruction. However, no online system can guarantee complete security.</p>
                            </div>
                        </section>

                        {/* Your Rights Section */}
                        <section className="bg-white p-12 rounded-[3.5rem] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.05)] border border-white/50">
                            <h2 className="text-3xl font-black text-[var(--color-primary)] mb-8 lowercase font-serif">your rights</h2>
                            <p className="text-gray-600 text-lg font-medium leading-relaxed mb-6">You may contact us to access, correct, or request deletion of your personal information. You may also withdraw consent for marketing communications at any time.</p>
                            <p className="text-gray-500 text-base font-medium">For further assistance, you may contact the <span className="text-[var(--color-primary)] font-bold underline">Office of the Information and Privacy Commissioner of Alberta</span>.</p>
                        </section>

                        {/* Contact Section */}
                        <div className="bg-amber-50/50 p-12 rounded-[3.5rem] border border-amber-100/50 text-center">
                            <h3 className="text-2xl font-black text-[var(--color-primary)] mb-4 uppercase">Questions or Concerns</h3>
                            <p className="text-gray-600 font-semibold text-lg mb-10 max-w-lg mx-auto">
                                If you have questions regarding this Privacy Policy or the handling of your personal information, please contact us:
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <a href="mailto:info@wildnorthernjourney.com" className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-[var(--color-primary)] text-white rounded-2xl text-xs font-black  tracking-widest shadow-xl hover:scale-105 transition-all">
                                    <Mail size={18} /> info@wildnorthernjourney.com
                                </a>
                                <div className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-white border border-gray-100 text-[var(--color-primary)] rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl">
                                    <Phone size={18} /> +1 (587) 897-5970
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

          
            </div>
        </div>
    );
};

export default PrivacyPolicy;