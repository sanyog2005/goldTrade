import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Building2, Share2, CreditCard, ShieldCheck } from 'lucide-react';

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80 } },
};

const BankDetails = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      className="space-y-6 pb-24 px-4 bg-slate-50 min-h-full font-sans"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      
      {/* 1. Header */}
      <motion.div variants={itemVariants} className="pt-2 text-center">
         <h1 className="text-2xl font-black text-slate-900 tracking-tight">Banking Partners</h1>
         <p className="text-sm text-slate-500 mt-1">Official accounts for RTGS / NEFT / IMPS</p>
      </motion.div>

      {/* 2. Premium "Virtual Card" Design */}
      <motion.div 
        variants={itemVariants} 
        className="relative w-full aspect-[1.58/1] bg-slate-900 rounded-2xl shadow-2xl shadow-slate-900/30 overflow-hidden text-white p-6 flex flex-col justify-between"
      >
        {/* Abstract Card Texture */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
        
        {/* Card Top Row */}
        <div className="relative z-10 flex justify-between items-start">
           <div>
             <h3 className="text-lg font-black tracking-widest text-amber-500">HDFC BANK</h3>
             <p className="text-[10px] text-slate-400 font-medium tracking-wide">PREFERRED PARTNER</p>
           </div>
           <CreditCard className="text-white/20" size={32} />
        </div>

        {/* Card Middle (Account Number) */}
        <div className="relative z-10 my-auto">
           <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Account Number</p>
           <div className="flex items-center gap-3">
             <span className="font-mono text-xl md:text-2xl font-bold tracking-widest text-white shadow-black drop-shadow-md">
               5020 0012 3456 78
             </span>
             <button 
               onClick={() => handleCopy('50200012345678')}
               className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md"
             >
               {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} className="text-white" />}
             </button>
           </div>
        </div>

        {/* Card Bottom Row */}
        <div className="relative z-10 flex justify-between items-end">
           <div>
             <p className="text-[9px] text-slate-400 font-bold uppercase">Account Name</p>
             <p className="font-medium tracking-wide text-sm">ONE GOLD PVT LTD</p>
           </div>
           <div className="text-right">
             <p className="text-[9px] text-slate-400 font-bold uppercase">IFSC Code</p>
             <p className="font-mono font-bold tracking-wide text-sm">HDFC0001234</p>
           </div>
        </div>
      </motion.div>

      {/* 3. Safety Badge */}
      <motion.div variants={itemVariants} className="bg-green-50 border border-green-100 p-3 rounded-xl flex items-center gap-3">
        <div className="p-2 bg-green-100 rounded-full text-green-600">
          <ShieldCheck size={20} />
        </div>
        <div>
          <p className="text-xs font-bold text-green-800">Verified Business Account</p>
          <p className="text-[10px] text-green-600">Payments are 100% secure and monitored.</p>
        </div>
      </motion.div>

      {/* 4. Action Buttons */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => handleCopy(`Account: 50200012345678\nIFSC: HDFC0001234\nName: ONE GOLD PVT LTD`)}
          className="flex items-center justify-center gap-2 bg-white border border-slate-200 p-4 rounded-xl shadow-sm text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <Copy size={18} />
          Copy All
        </button>
        <button className="flex items-center justify-center gap-2 bg-slate-900 text-white p-4 rounded-xl shadow-lg shadow-slate-900/20 text-sm font-bold hover:bg-slate-800 transition-colors">
          <Share2 size={18} />
          Share
        </button>
      </motion.div>

      {/* 5. UPI / QR Section (Optional Add-on) */}
      <motion.div variants={itemVariants} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
              <span className="font-black text-[10px] text-slate-600">UPI</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">onegold@hdfcbank</p>
              <p className="text-[10px] text-slate-400">Merchant UPI ID</p>
            </div>
         </div>
         <button className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
            Show QR
         </button>
      </motion.div>

    </motion.div>
  );
};

export default BankDetails;