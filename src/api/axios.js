import axios from 'axios';
import { API_BASE_URL } from './config';
import useLoadingStore from '../store/loadingStore';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to add the auth token and track requests
api.interceptors.request.use(
    (config) => {
        // Increment global loading counter
        useLoadingStore.getState().increment();

        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        useLoadingStore.getState().decrement();
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle 401 errors and track requests
api.interceptors.response.use(
    (response) => {
        // Decrement global loading counter
        useLoadingStore.getState().decrement();
        return response;
    },
    (error) => {
        // Decrement global loading counter even on error
        useLoadingStore.getState().decrement();

        if (error.response && error.response.status === 401) {
            // Check if it's not a login error to avoid loop
            if (!error.config.url.includes('/login')) {
                // localStorage.removeItem('token');
                // window.location.href = '/login'; 
            }
        }
        return Promise.reject(error);
    }
);

export default api;
