import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import App from '../App';
import authReducer from '../slices/authSlice';
import cartReducer from '../slices/cartSlice';
import { apiSlice } from '../slices/apiSlice';
import { ToastProvider } from '../components/ToastProvider';

describe('App shell', () => {
    it('renders header brand', () => {
        const store = configureStore({
            reducer: {
                auth: authReducer,
                cart: cartReducer,
                [apiSlice.reducerPath]: apiSlice.reducer,
            },
            middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
        });

        render(
            <Provider store={store}>
                <ToastProvider>
                    <MemoryRouter>
                        <App />
                    </MemoryRouter>
                </ToastProvider>
            </Provider>
        );

        expect(screen.getByText(/fertilizershop/i)).toBeInTheDocument();
    });
});
