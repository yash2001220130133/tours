import React, { useState } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import useCurrencyStore from '../store/currencyStore';

const MockPaymentForm = ({ symbol, amount, processing, handleMockSubmit, error }) => (
    <form onSubmit={handleMockSubmit} className="space-y-6">
        <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            <p className="text-xs text-gray-500 font-medium mb-3">SIMULATED CARD ENTRY</p>
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 h-12 bg-white border border-gray-200 rounded-lg flex items-center px-4 font-mono text-sm tracking-widest text-gray-400">
                    <span>4242 4242 4242 4242</span>
                </div>
                <div className="h-12 bg-white border border-gray-200 rounded-lg flex items-center px-4 font-mono text-sm text-gray-400">
                    <span>12 / 24</span>
                </div>
                <div className="h-12 bg-white border border-gray-200 rounded-lg flex items-center px-4 font-mono text-sm text-gray-400">
                    <span>***</span>
                </div>
            </div>
            <p className="mt-4 text-[11px] text-gray-400 leading-tight">
                This is a simulated form for testing purposes. No real payment data is collected or processed.
            </p>
        </div>

        {error && (
            <div className="flex items-center gap-2 p-4 bg-rose-50 text-rose-600 rounded-xl text-sm font-medium border border-rose-100">
                <AlertCircle size={18} />
                {error}
            </div>
        )}

        <button
            type="submit"
            disabled={processing}
            className="w-full py-4 bg-[#0055b3] hover:bg-[#004494] text-white font-bold rounded-xl text-base transition-all duration-300 shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
            {processing ? (
                <>
                    <Loader2 className="animate-spin" size={20} />
                    Simulating Payment...
                </>
            ) : (
                `Pay ${symbol}${amount.toFixed(2)}`
            )}
        </button>
    </form>
);

const LiveStripeForm = ({ clientSecret, onPaymentSuccess, amount, symbol, setError, error, processing, setProcessing }) => {
    const stripe = useStripe();
    const elements = useElements();

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!stripe || !elements) return;

        setProcessing(true);
        setError(null);

        try {
            // Trigger form validation and wallet collection before confirming payment
            const { error: submitError } = await elements.submit();
            if (submitError) {
                setError(submitError.message);
                setProcessing(false);
                return;
            }

            const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
                elements,
                clientSecret,
                confirmParams: {
                    return_url: window.location.href,
                },
                redirect: 'if_required'
            });

            if (stripeError) {
                setError(stripeError.message);
                setProcessing(false);
            } else if (paymentIntent && paymentIntent.status === 'succeeded') {
                // Wait for the verification and booking creation to complete
                await onPaymentSuccess(paymentIntent);
                setProcessing(false);
            } else {
                setProcessing(false);
            }
        } catch (err) {
            console.error("Payment submission error:", err);
            setError("An unexpected error occurred during payment.");
            setProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <PaymentElement
                options={{
                    layout: 'accordion',
                    paymentMethodOrder: ['apple_pay', 'google_pay', 'card']
                }}
            />

            {error && (
                <div className="flex items-center gap-2 p-4 bg-rose-50 text-rose-600 rounded-xl text-sm font-medium border border-rose-100">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={!stripe || processing}
                className="w-full py-4 bg-[#0055b3] hover:bg-[#004494] text-white font-bold rounded-xl text-base transition-all duration-300 shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                {processing ? (
                    <>
                        <Loader2 className="animate-spin" size={20} />
                        Processing...
                    </>
                ) : (
                    `Pay ${symbol}${amount.toFixed(2)}`
                )}
            </button>
        </form>
    );
};

const CheckoutForm = ({ clientSecret, onPaymentSuccess, amount, tour, startDate, guests, isMock }) => {
    const { currency, getSymbol } = useCurrencyStore();
    const symbol = getSymbol(currency);
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);

    const handleMockSubmit = async (event) => {
        event.preventDefault();
        setProcessing(true);
        setError(null);
        await new Promise(resolve => setTimeout(resolve, 2000));
        onPaymentSuccess({ id: 'mock_pi_' + Math.random().toString(36).substr(2, 9), status: 'succeeded' });
        setProcessing(false);
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 space-y-6">
                <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 mb-6 flex justify-between items-center">
                    <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Payment Amount</p>
                        <p className="text-4xl font-black text-gray-900">{symbol}{amount.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">To</p>
                        <p className="text-lg font-bold text-gray-900 leading-tight">{tour?.company || 'Wild Northern Journey'}</p>
                    </div>
                </div>

                <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                    <div className="mb-8">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">ACCEPTED PAYMENT METHODS</p>
                        <div className="flex flex-wrap items-center gap-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg" alt="Apple Pay" className="h-6" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Pay_Logo_%282020%29.svg" alt="Google Pay" className="h-6" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg" alt="Amex" className="h-6" />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 mb-6">
                        <div className="bg-blue-600 p-1.5 rounded-md">
                            <ShieldCheck size={14} className="text-white" />
                        </div>
                        <span className="text-sm font-bold text-gray-900">Secure Payment</span>
                        {isMock && (
                            <span className="ml-auto text-[10px] uppercase tracking-widest bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-black">
                                Mock Mode
                            </span>
                        )}
                    </div>

                    {isMock ? (
                        <MockPaymentForm
                            symbol={symbol}
                            amount={amount}
                            processing={processing}
                            handleMockSubmit={handleMockSubmit}
                            error={error}
                        />
                    ) : (
                        <LiveStripeForm
                            clientSecret={clientSecret}
                            onPaymentSuccess={onPaymentSuccess}
                            amount={amount}
                            symbol={symbol}
                            setError={setError}
                            error={error}
                            processing={processing}
                            setProcessing={setProcessing}
                        />
                    )}
                </div>
            </div>

            <div className="lg:w-[400px] space-y-4">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <h4 className="font-bold text-gray-900">Order summary</h4>
                    </div>

                    <div className="p-6 space-y-6">
                        <div className="flex justify-between gap-4">
                            <div className="flex-1">
                                <p className="font-bold text-gray-900 text-sm leading-tight mb-1">
                                    {tour?.title} — {
                                        startDate instanceof Date
                                            ? startDate.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })
                                            : typeof startDate === 'string'
                                                ? startDate
                                                : ''
                                    }
                                </p>
                                <p className="text-gray-500 text-xs">Up to 9 people</p>
                            </div>
                            <p className="font-bold text-gray-900 text-sm whitespace-nowrap">{symbol}{amount.toFixed(2)}</p>
                        </div>

                        <div className="pt-6 border-t border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="font-bold text-gray-900">Booking total</h4>
                                <p className="font-bold text-gray-900 text-lg">{symbol}{amount.toFixed(2)}</p>
                            </div>

                            <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-200 flex justify-between items-center">
                                <p className="text-sm font-bold text-blue-800">Total due</p>
                                <p className="font-bold text-blue-800 text-lg">{symbol}{amount.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutForm;
