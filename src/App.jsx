import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import LiveRate from './pages/LiveRate';
import Updates from './pages/Updates';
import BankDetails from './pages/BankDetails';
import ContactUs from './pages/ContactUs';
import { Bell, Menu, TrendingUp } from 'lucide-react';

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans">
        
        {/* Mobile Frame Container */}
        <div className="w-full max-w-md bg-[#FFFBE6] min-h-screen shadow-2xl relative flex flex-col border-x border-gray-200">
          
         <div className="pt-2 px-4 pb-2">
  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex justify-between items-center">
    
    {/* Left: Brand Identity */}
    <div className="flex items-center gap-3">
      {/* Logo Mark */}
      <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-md shadow-slate-200">
        <TrendingUp size={20} className="text-amber-400" strokeWidth={2.5} />
      </div>
      
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-lg font-black text-slate-900 leading-none tracking-tight">
          ONE GOLD
        </h1>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
          Premium Bullion
        </p>
      </div>
    </div>

    {/* Right: Actions */}
    
  </div>
</div>

          {/* --- Scrollable Content Area --- */}
          {/* pb-24 ensures content isn't hidden behind the bottom navbar */}
          <div className="flex-1 overflow-y-auto px-4 pb-24">
            <Routes>
              <Route path="/" element={<LiveRate />} />
              <Route path="/updates" element={<Updates />} />
              <Route path="/bank-details" element={<BankDetails />} />
              <Route path="/contact-us" element={<ContactUs />} />
            </Routes>
          </div>

          {/* --- Fixed Bottom Navigation --- */}
          <BottomNav />
          
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;