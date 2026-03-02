import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import "./DatePickerBooking.css"; // Custom styles for theme
import {
    Calendar,
    Users,
    Clock,
    Phone,
    Minus,
    Plus,
    User,
    ChevronRight,
    ChevronLeft,
    ShieldCheck,
    CreditCard,
    AlertCircle
} from 'lucide-react';

import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import useCurrencyStore from '../store/currencyStore';
import { getPackagePricing, createBooking, initiatePayment, verifyPayment } from '../api/services';
import CheckoutForm from './CheckoutForm';
import PaymentModal from './PaymentModal';
import RegisterModal from './RegisterModal';

// Initialize Stripe (Using a fallback key if env is not set)
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_TYooMQauvdEDq54NiTphI7jx');

const BookingWidget = ({ tour }) => {
    const { currency, convertPrice, getSymbol } = useCurrencyStore();
    const symbol = getSymbol(currency);
    const minPeople = 2;

    const [step, setStep] = useState(1); // 1: Selection, 2: Travellers, 3: Payment
    const [startDate, setStartDate] = useState(new Date());
    const [guests, setGuests] = useState({
        adults: 2,
        children: 0,
    });
    const [travellers, setTravellers] = useState([]);
    const [acceptedPolicy, setAcceptedPolicy] = useState(false);
    const [pricingRules, setPricingRules] = useState([]);
    const [clientSecret, setClientSecret] = useState('');
    const [paymentData, setPaymentData] = useState({ paymentId: '', paymentIntentId: '' });
    const [pickupLocation, setPickupLocation] = useState({ city: '', place: '', time: '' });
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPricing = async () => {
            try {
                const res = await getPackagePricing(tour.id);
                if (res.data.success) {
                    setPricingRules(res.data.data);
                }
            } catch (error) {
                console.error("Error fetching pricing rules:", error);
            }
        };
        if (tour?.id) {
            fetchPricing();
        }
    }, [tour.id]);

    // Initialize travellers array when guest count changes or moving to step 2
    useEffect(() => {
        if (step === 2 && travellers.length !== (guests.adults + guests.children)) {
            const newTravellers = [];
            // Add adults
            for (let i = 0; i < guests.adults; i++) {
                newTravellers.push({ name: '', age: '', gender: 'Male', type: 'Adult' });
            }
            // Add children
            for (let i = 0; i < guests.children; i++) {
                newTravellers.push({ name: '', age: '', gender: 'Male', type: 'Child' });
            }
            setTravellers(newTravellers);
        }
    }, [step, guests]);

    const totalGuests = guests.adults + guests.children;
    const currentRule = pricingRules.find(rule =>
        totalGuests >= rule.minPeople && totalGuests <= rule.maxPeople
    );

    const adultPrice = currentRule?.adultPrice || (tour.pricing?.[0]?.sharedPricing?.adult) || tour.pricing?.[0]?.adultPrice || tour.price || 0;
    const childPrice = currentRule?.childPrice || (tour.pricing?.[0]?.sharedPricing?.child) || tour.pricing?.[0]?.childPrice || adultPrice;

    const convertedPrice = convertPrice(adultPrice, currency);
    const convertedChildPrice = convertPrice(childPrice, currency);

    const updateGuest = (type, operation) => {
        setGuests(prev => {
            const newValue = operation === 'inc' ? prev[type] + 1 : prev[type] - 1;
            if (newValue < 0) return prev;
            if (type === 'adults' && newValue < 1 && prev.children === 0) return prev;
            return { ...prev, [type]: newValue };
        });
    };

    const subtotal = guests.adults * convertedPrice + guests.children * convertedChildPrice;
    const tax = Math.round(subtotal * 0.05);
    const total = Math.round(subtotal + tax);

    const handleNextStep = () => {
        if (step === 1) {
            if (totalGuests < minPeople) {
                setError(`Minimum ${minPeople} people required.`);
                return;
            }
            if (!acceptedPolicy) {
                setError("Please accept the policies.");
                return;
            }

            const token = localStorage.getItem('token');
            if (!token) {
                setIsRegisterModalOpen(true);
                return;
            }

            setError(null);
            setStep(2);
        } else if (step === 2) {
            // Validate travellers
            const invalid = travellers.some(t => !t.name || !t.age);
            if (invalid) {
                setError("Please fill in all traveller details.");
                return;
            }
            setError(null);
            handleInitializePayment();
        }
    };

    const handleInitializePayment = async () => {
        try {
            setError(null);

            if (!pickupLocation.city || !pickupLocation.place) {
                setError("Please select a pickup location.");
                return;
            }

            // 1. Initiate Payment
            const paymentRes = await initiatePayment({
                amount: total,
                currency: currency || 'usd',
                metadata: {
                    packageId: tour.id,
                    tourDate: startDate.toISOString().split('T')[0]
                }
            });

            if (paymentRes.data.success) {
                setClientSecret(paymentRes.data.data.clientSecret);
                setPaymentData({
                    paymentId: paymentRes.data.data.paymentId,
                    paymentIntentId: paymentRes.data.data.paymentIntentId
                });
                setIsPaymentModalOpen(true);
            } else {
                setError("Could not initialize payment. Please try again.");
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "An unexpected error occurred.");
        }
    };

    const handlePaymentSuccess = async (stripePaymentIntent) => {
        try {
            setError(null);
            console.log("Payment successful, verifying with backend...", stripePaymentIntent);

            // 2. Verify Payment
            const verifyRes = await verifyPayment({
                paymentIntentId: stripePaymentIntent.id || paymentData.paymentIntentId,
                paymentId: paymentData.paymentId
            });

            console.log("Verification response:", verifyRes.data);

            if (verifyRes.data.success) {
                // 3. Create Booking
                const bookingData = {
                    packageId: tour.id,
                    tourDate: startDate.toISOString().split('T')[0],
                    adults: guests.adults,
                    children: guests.children,
                    travellers: travellers.map(({ name, age, gender }) => ({ name, age: Number(age), gender })),
                    pickupLocation: pickupLocation,
                    paymentInfo: {
                        method: 'credit_card',
                        transactionId: stripePaymentIntent.id
                    }
                };

                console.log("Creating booking...", bookingData);
                const bookingRes = await createBooking(bookingData);
                console.log("Booking response:", bookingRes.data);

                if (bookingRes.data.success) {
                    alert("Booking & Payment Successful!");
                    setStep(1);
                    setGuests({ adults: 2, children: 0 });
                    setAcceptedPolicy(false);
                    setPickupLocation({ city: '', place: '', time: '' });
                    setIsPaymentModalOpen(false);
                } else {
                    setError("Payment verified but booking creation failed. Please contact support.");
                }
            } else {
                setError("Payment verification failed.");
            }
        } catch (err) {
            console.error("Post-payment error:", err);
            setError(err.response?.data?.message || "An error occurred after payment. Please contact support.");
        }
    };

    const updateTraveller = (index, field, value) => {
        const updated = [...travellers];
        updated[index][field] = value;
        setTravellers(updated);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden sticky top-24"
        >
            {/* Header / Progress */}
            <div className="bg-[#4E5A50] p-4 text-white">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-black uppercase tracking-widest opacity-60">Step {step} of 3</span>
                    <div className="flex gap-1">
                        {[1, 2, 3].map(i => (
                            <div key={i} className={`w-8 h-1 rounded-full ${step >= i ? 'bg-white' : 'bg-white/20'}`} />
                        ))}
                    </div>
                </div>
                <h3 className="text-lg font-bold">
                    {step === 1 && "Book Your Journey"}
                    {step === 2 && "Traveller Details"}
                    {step === 3 && "Complete Payment"}
                </h3>
            </div>

            <div className="p-4 space-y-4">
                {error && (
                    <div className="p-3 bg-rose-50 text-rose-600 rounded-lg text-xs font-medium border border-rose-100 flex items-center gap-2">
                        <AlertCircle size={14} />
                        {error}
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-4"
                        >
                            {/* Date Selection */}
                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black text-[#4E5A50] uppercase tracking-widest mb-2">
                                    <Calendar size={12} /> Select Date
                                </label>
                                <div className="booking-calendar-wrapper flex justify-center border border-gray-200 rounded-xl p-2 bg-gray-50/50">
                                    <DatePicker
                                        selected={startDate}
                                        onChange={(date) => setStartDate(date)}
                                        inline
                                        minDate={new Date()}
                                        calendarClassName="!border-none !font-sans !bg-transparent"
                                        dayClassName={(date) => {
                                            const isSelected = startDate && date.toDateString() === startDate.toDateString();
                                            return `hover:!bg-[#4E5A50] hover:!text-white !rounded-full transition-colors relative pb-4 ${isSelected ? 'selected-day' : ''}`;
                                        }}
                                        renderDayContents={(day, date) => {
                                            const isSelected = startDate && date.toDateString() === startDate.toDateString();
                                            return (
                                                <div className="flex flex-col items-center justify-center h-full">
                                                    <span className={`text-xs font-bold leading-none ${isSelected ? 'text-white' : ''}`}>{day}</span>
                                                    <span className={`text-[8px] font-black mt-0.5 ${isSelected ? 'text-white/90' : 'text-[#4E5A50] opacity-70'}`}>
                                                        {symbol}{convertPrice(adultPrice, currency)}
                                                    </span>
                                                </div>
                                            );
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Guest Selection */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-black text-[#4E5A50] uppercase tracking-widest mb-2">
                                    <Users size={12} /> Select Guests
                                </label>
                                {[
                                    { id: 'adults', label: 'Adult', sub: 'Age 16+' },
                                    { id: 'children', label: 'Children', sub: tour.childAgeRange ? `Age ${tour.childAgeRange}` : 'Age 6-15' },
                                ].map((type) => (
                                    <div key={type.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                                        <div>
                                            <p className="font-bold text-gray-800 text-sm">{type.label}</p>
                                            <p className="text-[10px] text-gray-500">{type.sub}</p>
                                        </div>
                                        <div className="flex items-center gap-3 bg-white rounded-xl p-1 shadow-sm border border-gray-200">
                                            <button onClick={() => updateGuest(type.id, 'dec')} className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"><Minus size={12} /></button>
                                            <span className="w-4 text-center font-bold text-gray-900 text-sm">{guests[type.id]}</span>
                                            <button onClick={() => updateGuest(type.id, 'inc')} className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#4E5A50] text-white hover:bg-[#3d4740]"><Plus size={12} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-start gap-2 p-2 pt-4">
                                <input type="checkbox" id="pol" checked={acceptedPolicy} onChange={(e) => setAcceptedPolicy(e.target.checked)} className="mt-1 w-4 h-4 text-[#4E5A50] border-gray-300 rounded focus:ring-[#4E5A50]" />
                                <label htmlFor="pol" className="text-[10px] text-gray-500 font-medium">I agree to the <a href="/terms-and-conditions" target="_blank" className="font-bold underline">Terms & Conditions</a>.</label>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar"
                        >
                            <button onClick={() => setStep(1)} className="flex items-center gap-1 text-[10px] font-black text-[#4E5A50] uppercase tracking-widest mb-2 hover:opacity-70">
                                <ChevronLeft size={12} /> Back to Selection
                            </button>
                            {/* Pickup Selection */}
                            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3 mb-4">
                                <h4 className="text-[10px] font-black text-[var(--color-primary)] uppercase tracking-widest">Select Pickup</h4>
                                <select
                                    className="w-full text-sm font-medium px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-[#4E5A50]"
                                    onChange={(e) => {
                                        const loc = JSON.parse(e.target.value);
                                        setPickupLocation({ city: loc.city, place: loc.location || loc.city, time: loc.time });
                                    }}
                                    value={pickupLocation.city ? JSON.stringify({ city: pickupLocation.city, location: pickupLocation.place, time: pickupLocation.time }) : ""}
                                >
                                    <option value="" disabled>Select a location</option>
                                    {tour.itinerary?.filter(item => item.type === 'pickup').flatMap(item => item.locations || []).map((loc, idx) => (
                                        <option key={idx} value={JSON.stringify(loc)}>
                                            {loc.city} - {loc.location} ({loc.time})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {travellers.map((t, i) => (
                                <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3">
                                    <h4 className="text-[10px] font-black text-[var(--color-primary)] uppercase tracking-widest">{t.type} {i + 1}</h4>
                                    <div className="space-y-2">
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            value={t.name}
                                            onChange={(e) => updateTraveller(i, 'name', e.target.value)}
                                            className="w-full text-sm font-medium px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-[#4E5A50]"
                                        />
                                        <div className="flex gap-2">
                                            <input
                                                type="number"
                                                placeholder="Age"
                                                value={t.age}
                                                onChange={(e) => updateTraveller(i, 'age', e.target.value)}
                                                className="flex-1 text-sm font-medium px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-[#4E5A50]"
                                            />
                                            <select
                                                value={t.gender}
                                                onChange={(e) => updateTraveller(i, 'gender', e.target.value)}
                                                className="flex-1 text-sm font-medium px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-[#4E5A50]"
                                            >
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Modal for Payment */}
                <PaymentModal
                    isOpen={isPaymentModalOpen}
                    onClose={() => setIsPaymentModalOpen(false)}
                    clientSecret={clientSecret}
                    amount={total}
                    onPaymentSuccess={handlePaymentSuccess}
                    bookingDetails={{ travellers }}
                    tour={tour}
                    startDate={startDate}
                    guests={guests}
                />

                <RegisterModal
                    isOpen={isRegisterModalOpen}
                    onClose={() => setIsRegisterModalOpen(false)}
                    onSuccess={() => {
                        setIsRegisterModalOpen(false);
                        setStep(2);
                    }}
                />

                {/* Footer Sum & Button */}
                {step < 3 && (
                    <div className="pt-4 border-t border-gray-100 space-y-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Price</p>
                                <p className="text-2xl font-black text-[#4E5A50]">{symbol}{total}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-gray-400 font-medium">Incl. 5% GST</p>
                                <p className="text-[11px] font-bold text-[#4E5A50]">{totalGuests} Travellers</p>
                            </div>
                        </div>

                        <button
                            onClick={handleNextStep}
                            className="w-full py-4 bg-[#4E5A50] hover:bg-[#3d4740] text-white font-black rounded-2xl text-sm uppercase tracking-[0.2em] transition-all shadow-xl flex items-center justify-center gap-2 group"
                        >
                            <span>{step === 1 ? 'Continue to Details' : 'Initialize Payment'}</span>
                            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}
            </div>

            <div className="bg-gray-50/50 p-4 flex items-center justify-center gap-6 border-t border-gray-100">
                <div className="flex flex-col items-center">
                    <ShieldCheck size={16} className="text-emerald-500 mb-1" />
                    <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Secure</span>
                </div>
                <div className="flex flex-col items-center">
                    <Clock size={16} className="text-blue-400 mb-1" />
                    <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Instant</span>
                </div>
                <div className="flex flex-col items-center">
                    <CreditCard size={16} className="text-amber-400 mb-1" />
                    <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Payment</span>
                </div>
            </div>
        </motion.div >
    );
};

export default BookingWidget;
