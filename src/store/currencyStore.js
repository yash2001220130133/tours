import { create } from 'zustand';

const exchangeRates = {
    CAD: 1,
    USD: 0.74,
    GBP: 0.58,
    EUR: 0.68,
    AUD: 1.12
};

const currencySymbols = {
    CAD: '$',
    USD: 'US$',
    GBP: '£',
    EUR: '€',
    AUD: 'A$'
};

const useCurrencyStore = create((set) => ({
    currency: 'CAD',
    setCurrency: (currency) => set({ currency }),
    convertPrice: (priceInCAD, currency) => {
        const rate = exchangeRates[currency] || 1;
        return Math.round(priceInCAD * rate);
    },
    getSymbol: (currency) => currencySymbols[currency] || '$'
}));

export default useCurrencyStore;
