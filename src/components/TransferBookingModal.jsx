import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X,
    ChevronDown,
    ChevronUp,
    Clock,
    MapPin,
    RotateCcw,
    Users,
    Globe,
    Check,
    ChevronLeft,
    ChevronRight,
    Maximize2
} from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import "./DatePickerBooking.css";
import useThemeStore from '../store/themeStore';
import PaymentModal from './PaymentModal';

const TransferBookingModal = ({ isOpen, onClose, transfer, direction }) => {
    const { theme } = useThemeStore();
    const [activeAccordion, setActiveAccordion] = useState('overview');
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    if (!transfer) return null;

    const timeSlots = [
        "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"
    ];

    const colors = {
        summer: {
            primary: "bg-[#4E5A50]",
            text: "text-[#4E5A50]",
            border: "border-[#4E5A50]",
            bgLight: "bg-[#4E5A50]/5",
            accent: "bg-[#A9D08E]",
            ring: "ring-[#4E5A50]",
        },
        winter: {
            primary: "bg-[#D97706]",
            text: "text-[#D97706]",
            border: "border-[#D97706]",
            bgLight: "bg-[#D97706]/5",
            accent: "bg-[#F59E0B]",
            ring: "ring-[#D97706]",
        }
    }[theme || 'winter'];

    const toggleAccordion = (id) => {
        setActiveAccordion(activeAccordion === id ? null : id);
    };

    const handleTimeSelect = (timeSlot) => {
        setSelectedTime(timeSlot);
        setIsPaymentModalOpen(true);
    };

    const accordionItem = (id, title, icon, content) => (
        <div className="border-b border-gray-200">
            <button
                onClick={() => toggleAccordion(id)}
                className="w-full py-6 flex items-center justify-between text-left hover:bg-gray-50 px-2 transition-colors"
            >
                <div className="flex items-center gap-4">
                    <span className="text-gray-900 font-black text-lg">{title}</span>
                </div>
                {activeAccordion === id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            <AnimatePresence>
                {activeAccordion === id && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="pb-8 px-2 text-gray-600 leading-relaxed space-y-4">
                            {content}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="max-w-6xl mx-auto fixed inset-0 z-[100] bg-white flex flex-col md:inset-4 md:rounded-2xl shadow-3xl overflow-hidden"
                >
                    {/* Header */}
                    <header className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                        <div className="flex items-center gap-2 cursor-pointer group">
                            <Globe size={18} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                            <span className="text-sm font-bold text-gray-600">English (US)</span>
                            <ChevronDown size={14} className="text-gray-400" />
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X size={24} className="text-gray-400" />
                        </button>
                    </header>

                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row min-h-full">

                            {/* Left Column: Details */}
                            <div className="flex-1 p-6 md:p-12 lg:border-r border-gray-100">
                                <div className="space-y-2 mb-8">
                                    <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
                                        {direction ? direction : transfer.title}
                                    </h1>
                                    <p className="text-gray-500 font-medium text-lg">
                                        Private Transfer • Up to 9 people with luggage • Up to 2.5 Hours
                                    </p>
                                </div>

                                {/* Gallery Section */}
                                <div className="space-y-4 mb-12">
                                    <div className="relative aspect-[16/9] rounded-xl overflow-hidden group">
                                        <img
                                            src={transfer.gallery[currentImageIndex]}
                                            alt="Transfer Hero"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-lg flex items-center gap-2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                            <Maximize2 size={14} /> Enlarge photo
                                        </div>
                                    </div>
                                    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                                        {transfer.gallery.map((img, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => setCurrentImageIndex(idx)}
                                                className={`relative w-24 aspect-[4/3] rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${currentImageIndex === idx ? colors.border : 'border-transparent opacity-60'}`}
                                            >
                                                <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Accordions */}
                                <div className="space-y-2">
                                    {accordionItem('overview', 'Overview', null, (
                                        <div className="space-y-6 pt-4">
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                                                    <Clock className="text-gray-400" size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-900">Duration</p>
                                                    <p className="text-gray-500">{transfer.overview.duration} - Please pick the closest available time to your preferred schedule and we will adjust accordingly after booking</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                                                    <MapPin className="text-gray-400" size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-900">Meeting point</p>
                                                    <p className="text-gray-500">{transfer.overview.meetingPoint}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                                                    <RotateCcw className="text-gray-400" size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-900">Cancellations</p>
                                                    <p className="text-gray-500">{transfer.overview.cancellations}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                                                    <Users className="text-gray-400" size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-900">Group size</p>
                                                    <p className="text-gray-500">{transfer.overview.groupSize}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                    {accordionItem('details', 'Activity details', null, (
                                        <div className="space-y-6">
                                            <p>{transfer.description}</p>
                                            <div className="space-y-4">
                                                <h4 className="font-black text-gray-900">What's included</h4>
                                                <ul className="space-y-3">
                                                    {transfer.included.map((f, i) => (
                                                        <li key={i} className="flex items-center gap-3">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                                                            <span>{f}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div className="space-y-4">
                                                <h4 className="font-black text-gray-900">What's not included</h4>
                                                <ul className="space-y-3">
                                                    <li className="flex items-center gap-3">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                                                        <span>Meals</span>
                                                    </li>
                                                    <li className="flex items-center gap-3">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                                                        <span>Gratuities for driver/guide</span>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    ))}

                                    {accordionItem('info', 'Additional information', null, (
                                        <div className="space-y-6">
                                            <div className="space-y-2">
                                                <h4 className="font-black text-gray-900">Check-in details</h4>
                                                <p>Your driver will meet you at the location of your choice. If you would prefer to be picked up at a more specific time than your booking indicates please let us know.</p>
                                                <p>For pick-ups from the Calgary Airport, your driver will contact you on the number provided to coordinate your pick-up location on the day of the tour.</p>
                                            </div>
                                            <div className="space-y-2">
                                                <h4 className="font-black text-gray-900">Special requirements</h4>
                                                <p>Please let us know if you require any booster seats for children.</p>
                                            </div>
                                        </div>
                                    ))}

                                    {accordionItem('preferences', 'Guest Preferences & Requests', null, (
                                        <div className="space-y-4">
                                            <p>{transfer.guestPreferences}</p>
                                        </div>
                                    ))}

                                    {accordionItem('privacy', 'Privacy Policy & Terms', null, (
                                        <div className="space-y-4">
                                            <p>{transfer.privacyPolicy}</p>
                                        </div>
                                    ))}

                                    {accordionItem('cancellations', 'Cancellations', null, (
                                        <div className="space-y-4">
                                            <p>{transfer.cancellationPolicy}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Column: Calendar & Time Slots */}
                            <div className="w-full lg:w-[400px] bg-gray-50/50 p-6 md:p-12">
                                <div className="space-y-8">
                                    <div className="flex flex-col gap-4">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-xl font-black text-gray-900">Select Date</h2>
                                        </div>
                                        <div className="booking-modal-calendar bg-white p-4 rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                                            <DatePicker
                                                selected={selectedDate}
                                                onChange={(date) => { setSelectedDate(date); setSelectedTime(null); }}
                                                inline
                                                minDate={new Date()}
                                                calendarClassName="!border-none !w-full"
                                                renderCustomHeader={({
                                                    date,
                                                    moveForward,
                                                    moveBackward,
                                                }) => (
                                                    <div className="flex items-center justify-between px-1 mb-6">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="text-lg font-black text-gray-900">
                                                                {date.toLocaleString('default', { month: 'long' })}
                                                            </span>
                                                            <span className="text-lg font-medium text-gray-400">
                                                                {date.getFullYear()}
                                                            </span>
                                                            <ChevronDown size={16} className="text-gray-400 mt-1" />
                                                        </div>
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={(e) => { e.preventDefault(); moveBackward(); }}
                                                                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
                                                            >
                                                                <ChevronLeft size={22} strokeWidth={2.5} />
                                                            </button>
                                                            <button
                                                                onClick={(e) => { e.preventDefault(); moveForward(); }}
                                                                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
                                                            >
                                                                <ChevronRight size={22} strokeWidth={2.5} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                                dayClassName={(date) =>
                                                    `transition-all 
                                                    ${selectedDate.toDateString() === date.toDateString() ? colors.primary + ' !text-white !font-black !shadow-lg' : ''} 
                                                    ${date < new Date().setHours(0, 0, 0, 0) ? 'opacity-20 pointer-events-none' : ''}`
                                                }
                                            />
                                        </div>
                                        <p className={`text-center font-bold text-sm ${colors.text}`}>Click a date to browse availability</p>
                                    </div>

                                    {/* Availability Time Slots */}
                                    {selectedDate && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="space-y-4"
                                        >
                                            <div className="border-t border-gray-200 pt-8">
                                                <h3 className="text-lg font-black text-gray-900 mb-6 transition-all">
                                                    {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                                                </h3>

                                                <div className="space-y-3">
                                                    {timeSlots.map((time, idx) => (
                                                        <button
                                                            key={idx}
                                                            onClick={() => handleTimeSelect(time)}
                                                            className={`group w-full bg-white border border-gray-200 p-5 rounded-xl flex items-center justify-between hover:border-blue-500 hover:shadow-md transition-all duration-300 ${selectedTime === time ? 'ring-2 ring-blue-500 border-blue-500' : ''}`}
                                                        >
                                                            <div className="text-left">
                                                                <p className="text-sm font-black text-[#1F2937] flex items-center gap-2">
                                                                    <span className="text-blue-600">{time}</span> {direction ? direction : transfer.title}
                                                                </p>
                                                                <p className="text-[10px] text-gray-400 font-medium mt-0.5">Email sales@albertablueskytours.com to request space</p>
                                                            </div>
                                                            <ChevronRight size={18} className="text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Attribution */}
                    <div className="border-t border-gray-100 px-12 py-6 bg-white flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-[10px] text-gray-400 font-medium italic">All prices are in Canadian dollars</p>

                        <p className="text-[10px] text-gray-400 font-medium">
                            See any illegal content? Report it using <a href="#" className="underline">this form</a>.
                        </p>
                    </div>

                    {/* Stripe Payment Modal */}
                    <PaymentModal
                        isOpen={isPaymentModalOpen}
                        onClose={() => setIsPaymentModalOpen(false)}
                        amount={transfer.price}
                        tour={{ title: direction ? direction : transfer.title }}
                        startDate={selectedDate}
                        guests={"Up to 9 people"}
                        clientSecret="mock_secret" // In a real app, this would be fetched from the server
                        onPaymentSuccess={() => {
                            setIsPaymentModalOpen(false);
                            onClose();
                        }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default TransferBookingModal;
