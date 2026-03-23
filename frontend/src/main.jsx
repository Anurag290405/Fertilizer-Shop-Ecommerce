import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import PrivateRoute from './components/PrivateRoute.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import { ToastProvider } from './components/ToastProvider.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ProductPage = lazy(() => import('./pages/ProductPage.jsx'));
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
const RegisterPage = lazy(() => import('./pages/RegisterPage.jsx'));
const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const ShippingPage = lazy(() => import('./pages/ShippingPage.jsx'));
const PaymentPage = lazy(() => import('./pages/PaymentPage.jsx'));
const PlaceOrderPage = lazy(() => import('./pages/PlaceOrderPage.jsx'));
const OrderPage = lazy(() => import('./pages/OrderPage.jsx'));
const MyOrdersPage = lazy(() => import('./pages/MyOrdersPage.jsx'));
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout.jsx'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage.jsx'));
const ProductAdminPage = lazy(() => import('./pages/admin/ProductAdminPage.jsx'));
const OrderAdminPage = lazy(() => import('./pages/admin/OrderAdminPage.jsx'));
const UserAdminPage = lazy(() => import('./pages/admin/UserAdminPage.jsx'));

const withSuspense = (component) => (
  <Suspense fallback={<div className="container mx-auto px-4 py-8">Loading...</div>}>
    {component}
  </Suspense>
);

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index={true} path="/" element={withSuspense(<HomePage />)} />
      <Route path="/product/:id" element={withSuspense(<ProductPage />)} />
      <Route path="/login" element={withSuspense(<LoginPage />)} />
      <Route path="/register" element={withSuspense(<RegisterPage />)} />
      <Route path="/cart" element={withSuspense(<CartPage />)} />

      <Route path="" element={<PrivateRoute />}>
        <Route path="/shipping" element={withSuspense(<ShippingPage />)} />
        <Route path="/payment" element={withSuspense(<PaymentPage />)} />
        <Route path="/placeorder" element={withSuspense(<PlaceOrderPage />)} />
        <Route path="/order/:id" element={withSuspense(<OrderPage />)} />
        <Route path="/myorders" element={withSuspense(<MyOrdersPage />)} />
        <Route path="/profile" element={withSuspense(<ProfilePage />)} />
      </Route>

      <Route path="" element={<AdminRoute />}>
        <Route path="/admin" element={withSuspense(<AdminLayout />)}>
          <Route index={true} element={withSuspense(<AdminDashboardPage />)} />
          <Route path="products" element={withSuspense(<ProductAdminPage />)} />
          <Route path="orders" element={withSuspense(<OrderAdminPage />)} />
          <Route path="users" element={withSuspense(<UserAdminPage />)} />
        </Route>
      </Route>
    </Route>
  )
);

import { Provider } from 'react-redux';
import store from './store.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </Provider>
  </React.StrictMode>
);
