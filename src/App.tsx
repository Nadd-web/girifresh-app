import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { TrackOrderModal } from './components/TrackOrderModal';
import { CustomerPage } from './pages/CustomerPage';
import { AdminPage } from './pages/AdminPage';

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#FBF9F5] text-stone-800 flex flex-col">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<CustomerPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </div>
          <CartDrawer />
          <CheckoutModal />
          <TrackOrderModal />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
