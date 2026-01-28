import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Mail, Clock, ChevronRight, Globe, ArrowUpRight } from 'lucide-react';

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 25 } },
};

const ContactUs = () => {
  return (
    <motion.div 
      className="space-y-4 pb-24 px-4 bg-white min-h-full font-sans"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      
      {/* 1. Minimal Header */}
      <motion.div variants={itemVariants} className="pt-6 pb-2">
         <h1 className="text-3xl font-black text-slate-900 tracking-tight">Contact Support</h1>
         <p className="text-sm text-slate-600 font-medium mt-1">We are here to help you 24/7.</p>
      </motion.div>

      {/* 2. Primary Actions - Flat & Bold */}
      <motion.div variants={itemVariants} className="grid gap-3">
        
        {/* Whatsapp Button - Solid Green Block */}
        <motion.button 
          whileTap={{ scale: 0.99 }}
          className="w-full bg-green-600 text-white p-4 rounded-xl border border-green-700 flex items-center justify-between"
        >
           <div className="flex items-center gap-4">
             <MessageCircle size={24} strokeWidth={2.5} />
             <div className="text-left">
               <div className="text-xs font-bold uppercase tracking-wider opacity-80">Chat Now</div>
               <div className="text-lg font-bold tracking-tight">WhatsApp Support</div>
             </div>
           </div>
           <ArrowUpRight size={20} />
        </motion.button>

        {/* Call Button - Solid Blue Block */}
        <motion.button 
          whileTap={{ scale: 0.99 }}
          className="w-full bg-blue-600 text-white p-4 rounded-xl border border-blue-700 flex items-center justify-between"
        >
           <div className="flex items-center gap-4">
             <Phone size={24} strokeWidth={2.5} />
             <div className="text-left">
               <div className="text-xs font-bold uppercase tracking-wider opacity-80">Call Us</div>
               <div className="text-lg font-bold tracking-tight">1800-GOLD-HELP</div>
             </div>
           </div>
           <ArrowUpRight size={20} />
        </motion.button>
      </motion.div>

      {/* 3. Office Information - High Contrast Card */}
      <motion.div variants={itemVariants} className="mt-2 border border-slate-200 rounded-xl overflow-hidden">
         <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
            <div className="flex items-center gap-2">
               <MapPin size={18} className="text-slate-900" />
               <span className="font-bold text-slate-900 text-sm uppercase tracking-wide">Headquarters</span>
            </div>
            <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-1 rounded">MUMBAI</span>
         </div>
         
         <div className="p-5 bg-white">
            <p className="text-base font-medium text-slate-800 leading-relaxed">
               123, Gold Market Tower,<br/>
               Zaveri Bazaar, Kalbadevi,<br/>
               Mumbai - 400002
            </p>
            
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email Support</p>
                  <p className="text-sm font-bold text-slate-900">support@onegold.com</p>
               </div>
               <a href="mailto:support@onegold.com" className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50">
                  <Mail size={18} className="text-slate-700" />
               </a>
            </div>
         </div>
      </motion.div>

      {/* 4. Business Hours - Simple List */}
      <motion.div variants={itemVariants} className="border border-slate-200 rounded-xl p-4 flex items-start gap-4">
         <Clock size={20} className="text-slate-400 mt-1" />
         <div>
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Operating Hours</p>
           <p className="text-sm font-bold text-slate-900">Mon - Sat: 10:00 AM - 07:00 PM</p>
           <p className="text-xs font-medium text-red-500 mt-1">Closed on Sundays</p>
         </div>
      </motion.div>

      {/* 5. Website Link - Text Only */}
      <motion.div variants={itemVariants} className="pt-2 text-center">
        <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline">
          <Globe size={16} />
          Visit Official Website
        </a>
      </motion.div>

    </motion.div>
  );
};

export default ContactUs;