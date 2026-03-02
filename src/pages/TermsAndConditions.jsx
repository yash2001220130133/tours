import React from 'react';
import { motion } from 'framer-motion';
import {
    Scale,
    CreditCard,
    Calendar,
    Sparkles,
    Ban,
    Users,
    AlertTriangle,
    ShieldCheck,
    Mountain,
    Leaf,
    ExternalLink,
    Clock,
    Camera,
    MessageSquare,
    Globe,
    FileText,
    Shield,
    Gavel,
    Info,
    Mail,
    Phone,
    CheckCircle2,
    Lock,
    Eye
} from 'lucide-react';
import PageHero from '../components/PageHero';

const TermsAndConditions = () => {
    const sectionVariants = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }
    };

    return (
        <div className="min-h-screen bg-[#fbfdfc] relative overflow-hidden font-['Nirmala_UI',_sans-serif] text-left">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden text-left">
                <div className="absolute -top-20 -right-20 w-[800px] h-[800px] bg-[var(--color-primary-light)] rounded-full mix-blend-multiply filter blur-[100px] opacity-40" />
                <div className="absolute top-40 -left-20 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-[120px] opacity-10" />
                <div className="absolute bottom-40 right-40 w-[500px] h-[500px] bg-amber-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-20" />
            </div>

            <PageHero
                tag="Wild Northern Journey Inc."
                heading={
                    <span className="font-impact uppercase tracking-tight">
                        Terms <br />
                        <span className="text-transparent italic bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 font-serif font-light lowercase">
                            & Conditions
                        </span>
                    </span>
                }
                subheading="Please read our terms carefully before booking your adventure."
                image="https://res.cloudinary.com/df6zfllcw/image/upload/v1770459347/about3image_ohsq95.avif"
                Icon={Scale}
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10 py-12 text-left">
                {/* Introduction & Age Requirement */}
                <motion.div
                    {...sectionVariants}
                    className="max-w-4xl mb-12 text-left"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[var(--color-primary)]/10 text-[var(--color-primary)] text-sm font-black uppercase tracking-[0.3em] mb-6 shadow-sm">
                        <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-primary-light)]" />
                        Official Agreement
                    </div>
                    <p className="text-gray-600 text-xl font-medium leading-relaxed border-l-4 border-amber-300 pl-8 text-left mb-6">
                        These Terms & Conditions (“Terms”) apply to the use of the Wild Northern Journey Inc. website (“Website”) and to all tours and experiences operated by Wild Northern Journey Inc., a tour operator based in Calgary, Alberta, Canada. By accessing the Website or booking a tour, you acknowledge that you have read, understood, and agreed to these Terms.
                    </p>
                    <p className="text-gray-500 text-xl font-medium bg-gray-50 p-4 rounded-xl inline-block">
                        Guests must be at least 18 years old to book, or under 18 with the consent of a legal guardian.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-12 gap-12 items-start text-left">
                    {/* Main Content Area (Left) */}
                    <div className="lg:col-span-8 space-y-12 text-left">

                        {/* Payments & Pricing */}
                        <section className="bg-white p-4 md:p-6 rounded-[1.5rem]  shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 text-left">
                            <div className="flex items-center gap-5 mb-10 text-left">
                                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shadow-sm">
                                    <CreditCard size={28} />
                                </div>
                                <h2 className="text-4xl font-impact uppercase text-[var(--color-primary)] tracking-wide text-left">Payments & Pricing</h2>
                            </div>
                            <div className="space-y-4 text-gray-600 text-lg leading-relaxed text-left">
                                <p className="font-medium">Wild Northern Journey Inc. accepts payments via Visa, Mastercard, American Express, Apple Pay, Google Pay, PayPal, approved bank or e-transfers, and other methods.</p>

                                <div className="space-y-6 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
                                    <h4 className="font-impact text-xl uppercase text-[var(--color-primary)]">Payment Structure</h4>
                                    <ul className="space-y-4">
                                        <li className="flex gap-4">
                                            <div className="mt-1.5"><CheckCircle2 size={18} className="text-amber-500" /></div>
                                            <p><span className="font-bold text-[var(--color-primary)]">Shared Tours:</span> Full payment is required at the time of booking to confirm your reservation. Cancellations are subject to the 72-hour cancellation policy outlined in our Cancellation & Refund Policy.</p>
                                        </li>
                                        <li className="flex gap-4">
                                            <div className="mt-1.5"><CheckCircle2 size={18} className="text-amber-500" /></div>
                                            <p><span className="font-bold text-[var(--color-primary)]">Private & Custom Tours (1–6 Guests):</span> Full payment is required at the time of booking. Cancellations are subject to the 7-day cancellation policy.</p>
                                        </li>
                                        <li className="flex gap-4">
                                            <div className="mt-1.5"><CheckCircle2 size={18} className="text-amber-500" /></div>
                                            <p><span className="font-bold text-[var(--color-primary)]">Private & Custom Tours (7+ Guests):</span> A 25% non-refundable deposit is required to secure your tour date. The remaining balance must be paid at least 14 days before departure.</p>
                                        </li>
                                    </ul>
                                </div>

                                <p>Bookings made within 14 days of the tour require full payment at the time of booking. Failure to complete payment by the specified deadline may result in cancellation without liability to Wild Northern Journey Inc.</p>
                                <p>All prices are listed in Canadian Dollars and do not include applicable taxes, gratuities, or card processing fees unless explicitly stated. Prices may change until a booking is fully confirmed. Gratuities for guides and drivers are optional. No refunds are issued for no-shows, missed departures, or unused services.</p>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                    <Lock size={12} /> While secure payment systems are used, Wild Northern Journey Inc. is not responsible for unauthorized access or losses beyond reasonable control.
                                </p>
                            </div>
                        </section>

                        {/* Bookings & Confirmations */}
                        <section className="bg-gray-50 p-4 md:p-6 rounded-[1.5rem]  border border-gray-100 text-left">
                            <div className="flex items-center gap-5 mb-10 text-left">
                                <div className="w-14 h-14 rounded-2xl bg-white text-[var(--color-primary)] flex items-center justify-center shadow-sm">
                                    <Calendar size={28} />
                                </div>
                                <h2 className="text-3xl font-impact uppercase text-[var(--color-primary)] tracking-wide text-left">Bookings & Confirmations</h2>
                            </div>
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-left">
                                <p>Tour availability is subject to change without notice. Wild Northern Journey Inc. reserves the right to modify, reschedule, or cancel tours due to operational requirements, weather, safety concerns, or insufficient bookings. Reasonable alternatives will be offered when changes occur.</p>
                                <p>Bookings are confirmed only after full payment is received. Confirmation emails acknowledge payment and provide tour details.</p>
                            </div>
                        </section>

                        {/* Custom & Private Experiences */}
                        <section className="bg-white p-4 md:p-6 rounded-[1.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 text-left">
                            <div className="flex items-center gap-5 mb-8 text-left">
                                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shadow-sm">
                                    <Sparkles size={28} />
                                </div>
                                <h2 className="text-3xl font-impact uppercase text-[var(--color-primary)] tracking-wide text-left">Custom & Private Experiences</h2>
                            </div>
                            <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-left">
                                <p>Guests requesting personalized or private tours may submit an inquiry via the Website or contact the company directly. A customized itinerary and pricing proposal will be provided.</p>
                                <p>Once approved, payment must be completed to confirm the experience. Final confirmation and instructions are issued upon successful payment. Custom experiences may have additional terms specified in the proposal.</p>
                            </div>
                        </section>

                        {/* Guest Conduct & Substance Policy */}
                        <section className="bg-white p-4 md:p-6 rounded-[1.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 text-left">
                            <div className="flex items-center gap-5 mb-10 text-left">
                                <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shadow-sm">
                                    <Users size={28} />
                                </div>
                                <h2 className="text-4xl font-impact uppercase text-[var(--color-primary)] tracking-wide text-left">Guest Conduct & Participation</h2>
                            </div>
                            <div className="space-y-10 text-left">
                                <div className="text-left space-y-4">
                                    <p className="text-gray-600 text-lg leading-relaxed text-left">Guests are expected to behave respectfully toward guides, fellow travelers, wildlife, and the environment. All guests must follow safety instructions, park regulations, and applicable laws. Wild Northern Journey Inc. reserves the right to remove any guest whose behavior is disruptive, unsafe, or inappropriate, without refund.</p>
                                </div>

                                <div className="p-8 rounded-[1.5rem] bg-rose-50 border border-rose-100 text-left relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-10">
                                        <Ban size={120} />
                                    </div>
                                    <h4 className="font-impact text-2xl uppercase text-rose-600 mb-4 flex items-center gap-3 text-left">
                                        <AlertTriangle size={24} /> Alcohol, Cannabis & Substance Policy
                                    </h4>
                                    <p className="text-rose-900/80 text-lg leading-relaxed font-medium text-left z-10 relative">
                                        A strict zero-tolerance policy applies to alcohol, cannabis (including edibles and vaping products), and recreational drugs during tours, regardless of legal status in Canada. Intoxicated guests may be denied participation, removed from the tour, or have the tour ended immediately, without refund. This ensures the safety of guests, staff, wildlife, and the public.
                                    </p>
                                </div>

                                <div className="bg-[var(--color-primary)] text-white p-8 rounded-[1.5rem] text-left">
                                    <h4 className="font-impact text-xl uppercase text-amber-400 mb-6 text-left tracking-wide shrink-0">Punctuality</h4>
                                    <p className="text-white/90 text-lg leading-relaxed text-left">
                                        Guests must arrive on time. Late arrivals on shared tours may be left behind if more than 15 minutes late at scheduled stops, and no refund will be issued.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Guest Responsibilities */}
                        <section className="bg-gray-50 p-8 md:p-10 rounded-[2rem] border border-gray-100 text-left">
                            <div className="flex items-center gap-5 mb-10 text-left">
                                <div className="w-14 h-14 rounded-2xl bg-white text-[var(--color-primary)] flex items-center justify-center shadow-sm">
                                    <Info size={28} />
                                </div>
                                <h2 className="text-3xl font-impact uppercase text-[var(--color-primary)] tracking-wide text-left">Guest Responsibilities</h2>
                            </div>
                            <ul className="space-y-4 text-gray-600 text-lg font-medium text-left">
                                <li className="flex gap-4 items-start">
                                    <div className="mt-1.5 shrink-0"><CheckCircle2 size={18} className="text-green-500" /></div>
                                    <p>Seat belts must always be worn while vehicles are in motion.</p>
                                </li>
                                <li className="flex gap-4 items-start">
                                    <div className="mt-1.5 shrink-0"><CheckCircle2 size={18} className="text-green-500" /></div>
                                    <p>Standing or moving inside vehicles is prohibited.</p>
                                </li>
                                <li className="flex gap-4 items-start">
                                    <div className="mt-1.5 shrink-0"><CheckCircle2 size={18} className="text-green-500" /></div>
                                    <p>Guests under 18 must be accompanied by a parent or legal guardian.</p>
                                </li>
                                <li className="flex gap-4 items-start">
                                    <div className="mt-1.5 shrink-0"><CheckCircle2 size={18} className="text-green-500" /></div>
                                    <p>Guests must be physically and mentally capable of participating in tours and following safety instructions.</p>
                                </li>
                                <li className="flex gap-4 items-start">
                                    <div className="mt-1.5 shrink-0"><CheckCircle2 size={18} className="text-green-500" /></div>
                                    <p>Wild Northern Journey Inc. is not responsible for injuries caused by guest negligence.</p>
                                </li>
                            </ul>
                        </section>

                        {/* Adventure Activities & Assumption of Risk */}
                        <section className="bg-gray-900 p-10 md:p-12 rounded-[2rem] text-white relative overflow-hidden text-left shadow-2xl">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-bl-full transform translate-x-20 -translate-y-20 text-left" />
                            <div className="flex items-center gap-5 mb-10 text-left relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-white/10 text-amber-400 flex items-center justify-center backdrop-blur-sm">
                                    <Mountain size={28} />
                                </div>
                                <h2 className="text-4xl font-impact uppercase tracking-wide text-left">Adventure Activities & Risk</h2>
                            </div>
                            <div className="space-y-6 text-gray-300 text-lg leading-relaxed text-left relative z-10 font-medium">
                                <p>Participation in tours—including sightseeing and light hiking—carries inherent risks. Guests must follow guide instructions and safety rules. Tours may involve uneven terrain, wildlife encounters, changing weather, snow, ice, wind, water-based activities, and high elevations.</p>
                                <p>Guests must disclose any medical, mobility, or health concerns at the time of booking. Wild Northern Journey Inc. is not liable for indirect or incidental damages. Participation is at the guest’s own risk. Participants and guardians agree not to hold Wild Northern Journey responsible for any claims.</p>
                                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-base italic">
                                    <p>Certain experiences may require a signed waiver; failure to complete required documentation may result in removal without refund.</p>
                                </div>
                            </div>
                        </section>

                        {/* Legal and Environmental Grid */}
                        <div className="grid md:grid-cols-2 gap-8 text-left">
                            <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.05)] text-left flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-6">
                                    <Leaf size={24} />
                                </div>
                                <h3 className="text-2xl font-impact uppercase text-[var(--color-primary)] mb-4 text-left">Environmental Responsibility</h3>
                                <p className="text-gray-500 text-lg leading-relaxed mb-auto text-left">Guests are expected to respect wildlife, follow park regulations, and minimize environmental impact. Wild Northern Journey Inc. promotes responsible and sustainable tourism.</p>
                            </div>
                            <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.05)] text-left flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                                    <ExternalLink size={24} />
                                </div>
                                <h3 className="text-2xl font-impact uppercase text-[var(--color-primary)] mb-4 text-left">Third-Party Experiences</h3>
                                <p className="text-gray-500 text-lg leading-relaxed mb-auto text-left">Some activities may be operated by independent third-party providers. Bookings of these services are subject to the provider’s terms, including cancellations, schedule changes, safety procedures, and operational decisions. Wild Northern Journey Inc. is not responsible for third-party actions or decisions.</p>
                            </div>
                        </div>

                        {/* Schedule Changes & Photo/SMS policy */}
                        <section className="bg-white p-8 md:p-10 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 text-left">
                            <div className="grid md:grid-cols-2 gap-10 text-left">
                                <div className="space-y-4">
                                    <h3 className="font-impact text-2xl uppercase text-[var(--color-primary)] mb-3 flex items-center gap-3"><Clock size={20} className="text-amber-500" /> Schedule & Liability</h3>
                                    <p className="text-gray-600 text-lg leading-relaxed">Tour durations may vary due to weather, traffic, road conditions, or group size. Wild Northern Journey Inc. is not responsible for lost, stolen, or damaged personal belongings.</p>
                                    <p className="text-gray-600 text-lg leading-relaxed">To the fullest extent permitted by law, the company, its employees, and affiliates are not liable for direct, indirect, or consequential damages, including personal injury or property loss. Delays or disruptions caused by events beyond reasonable control—such as natural disasters, government actions, or road closures—are not the responsibility of the company.</p>
                                </div>
                                <div className="space-y-8">
                                    <div className="space-y-3">
                                        <h3 className="font-impact text-2xl uppercase text-[var(--color-primary)] mb-3 flex items-center gap-3"><Camera size={20} className="text-amber-500" /> Photos & Feedback</h3>
                                        <p className="text-gray-600 text-lg leading-relaxed">By submitting reviews, photos, videos or feedback, guests grant Wild Northern Journey a non-exclusive, royalty-free license to use them for marketing, unless stated otherwise. Guests who do not wish to be photographed or filmed must notify the company in writing before the tour.</p>
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="font-impact text-2xl uppercase text-[var(--color-primary)] mb-3 flex items-center gap-3"><MessageSquare size={20} className="text-amber-500" /> SMS & Communications</h3>
                                        <p className="text-gray-600 text-lg leading-relaxed">Phone numbers collected for SMS communication are confidential and not shared with third parties. Messages may include booking confirmations, itinerary updates, and pickup reminders. Standard carrier and international messaging rates may apply.</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Right Sidebar */}
                    <div className="lg:col-span-4 space-y-6 text-left">
                        {/* Intellectual Property */}
                        <section className="bg-[var(--color-primary)] p-8 rounded-[1.5rem] text-white shadow-2xl relative overflow-hidden group text-left">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700 text-left" />
                            <h3 className="text-2xl tracking-wide font-impact uppercase mb-4 relative z-10 text-white text-left">Intellectual Property</h3>
                            <p className="text-white/80 text-base font-medium leading-relaxed mb-6 relative z-10 text-left">
                                All content on the Website—including text, itineraries, images, videos, graphics, logos, and branding—is the exclusive property of Wild Northern Journey Inc. and is protected by copyright and other applicable laws. Unauthorized use, reproduction, distribution, or commercial use of any content, including the company name, logo, or brand elements, is strictly prohibited and may result in legal action.
                            </p>
                            <div className="flex items-center gap-2 text-amber-400 text-sm font-black uppercase tracking-widest relative z-10 text-left">
                                <Shield size={16} strokeWidth={3} /> Protected Brand
                            </div>
                        </section>

                        {/* Travel Insurance */}
                        <section className="p-8 rounded-[1.5rem] bg-amber-50 border border-amber-100 shadow-sm text-left">
                            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4">
                                <Globe size={24} />
                            </div>
                            <h4 className="text-base font-impact uppercase tracking-widest text-[var(--color-primary)] mb-3 text-left">Travel Insurance</h4>
                            <p className="text-gray-600 text-lg font-medium leading-relaxed text-left">
                                Guests are strongly encouraged to obtain comprehensive travel insurance covering medical expenses, evacuation, rescue services, and high-risk activities. Wild Northern Journey Inc. is not responsible for incidents arising from weather, wildlife encounters, terrain, or failure to follow guide instructions.
                            </p>
                        </section>

                        {/* Legal Meta Clauses */}
                        <section className="bg-white p-8 rounded-[1.5rem] border border-gray-100 shadow-sm text-left">
                            <div className="space-y-8 text-left">
                                <div className="text-left">
                                    <h4 className="font-impact text-xl uppercase text-[var(--color-primary)] mb-2 text-left">Governing Law</h4>
                                    <p className="text-gray-500 text-lg leading-relaxed text-left">These Terms are governed by the laws of Canada and the Province of Alberta. Disputes shall be subject to the exclusive jurisdiction of the courts located in Calgary, Alberta.</p>
                                </div>
                                <div className="text-left">
                                    <h4 className="font-impact text-xl uppercase text-[var(--color-primary)] mb-2 text-left">Severability</h4>
                                    <p className="text-gray-500 text-lg leading-relaxed text-left">If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions remain in full force and effect.</p>
                                </div>
                                <div className="text-left">
                                    <h4 className="font-impact text-xl uppercase text-[var(--color-primary)] mb-2 text-left">Amendments</h4>
                                    <p className="text-gray-500 text-lg leading-relaxed text-left">Wild Northern Journey Inc. reserves the right to update or modify these Terms at any time. Continued use of the Website or participation in tours constitutes acceptance of the revised Terms.</p>
                                </div>
                            </div>
                        </section>

                        {/* Final Acknowledgment sticky */}
                        <div className="bg-white p-6 rounded-2xl border-2 border-amber-100 text-center text-left sticky bottom-8 shadow-2xl z-20">
                            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-4 shadow-sm">
                                <ShieldCheck size={24} />
                            </div>
                            <h3 className="text-xl font-impact text-[var(--color-primary)] mb-2 uppercase text-center">Acknowledgment</h3>
                            <p className="text-gray-500 text-base leading-relaxed font-bold text-center uppercase tracking-wide">
                                By using the Wild Northern Journey Inc. Website or booking a tour, you confirm that you have read, understood, and agreed to these Terms & Conditions and related policies.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;