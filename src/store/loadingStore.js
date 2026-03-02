import { create } from 'zustand';

const useLoadingStore = create((set) => ({
    pendingRequests: 0,
    isApiLoading: false,
    increment: () => set((state) => ({
        pendingRequests: state.pendingRequests + 1,
        isApiLoading: true
    })),
    decrement: () => set((state) => {
        const newCount = Math.max(0, state.pendingRequests - 1);
        return {
            pendingRequests: newCount,
            isApiLoading: newCount > 0
        };
    }),
}));

export default useLoadingStore;
