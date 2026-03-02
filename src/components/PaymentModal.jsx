import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from './CheckoutForm';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_TYooMQauvdEDq54NiTphI7jx');

const PaymentModal = ({ isOpen, onClose, clientSecret, amount, onPaymentSuccess, bookingDetails, tour, startDate, guests }) => {
    if (!isOpen) return null;

    const modalContent = (
        <AnimatePresence>
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/70 backdrop-blur-md"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative bg-white rounded-3xl w-full max-w-6xl max-h-[90vh] overflow-y-auto shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 text-gray-400 hover:text-gray-900 hover:bg-gray-200 transition-all z-10"
                    >
                        <X size={20} />
                    </button>

                    <div className="p-8 md:p-12">
                        <div className="mb-8">
                            <h2 className="text-2xl font-black text-gray-900">Complete Payment</h2>
                            <p className="text-gray-500 font-medium">Please review your order and provide payment details</p>
                        </div>

                        {clientSecret === "mock_secret" ? (
                            <CheckoutForm
                                clientSecret={clientSecret}
                                amount={amount}
                                onPaymentSuccess={onPaymentSuccess}
                                bookingDetails={bookingDetails}
                                tour={tour}
                                startDate={startDate}
                                guests={guests}
                                isMock={true}
                            />
                        ) : (
                            <Elements stripe={stripePromise} options={{ clientSecret }}>
                                <CheckoutForm
                                    clientSecret={clientSecret}
                                    amount={amount}
                                    onPaymentSuccess={onPaymentSuccess}
                                    bookingDetails={bookingDetails}
                                    tour={tour}
                                    startDate={startDate}
                                    guests={guests}
                                    isMock={false}
                                />
                            </Elements>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );

    return createPortal(modalContent, document.body);
};

export default PaymentModal;
