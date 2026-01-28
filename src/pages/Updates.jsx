import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Tag, ChevronRight, Newspaper, TrendingUp, AlertCircle, Filter } from 'lucide-react';

// --- Mock Data ---
const newsItems = [
  {
    id: 1,
    title: "Gold Hits All-Time High",
    summary: "Global markets react as gold surpasses ₹72,500 mark amidst economic uncertainty. Analysts predict a further bullish trend for the next quarter.",
    time: "10 mins ago",
    category: "MARKET ALERT",
    type: "alert" // alert, standard
  },
  {
    id: 2,
    title: "Silver Import Duties Revised",
    summary: "The government has announced a 2% reduction in import duties for silver blocks, expected to lower domestic prices by next week.",
    time: "2 hours ago",
    category: "POLICY",
    type: "standard"
  },
  {
    id: 3,
    title: "Rupee Strengthens Against Dollar",
    summary: "INR closed at 83.20 today, showing resilience against the USD. This helps stabilize the landing cost of bullion.",
    time: "4 hours ago",
    category: "ECONOMY",
    type: "standard"
  },
  {
    id: 4,
    title: "Weekly Market Outlook",
    summary: "Read our expert analysis on why next week is crucial for short-term investors. Key resistance levels identified.",
    time: "Yesterday",
    category: "ANALYSIS",
    type: "standard"
  }
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 80 } },
};

const Updates = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Gold', 'Silver', 'Policy'];

  return (
    <motion.div 
      className="bg-slate-50 min-h-full pb-24 font-sans"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      
      {/* 1. Header Section */}
      <motion.div variants={itemVariants} className="pt-6 px-5 pb-4 bg-white border-b border-slate-100">
         <div className="flex justify-between items-end mb-4">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">Market Insights</h1>
              <p className="text-xs text-slate-500 font-medium mt-1">Real-time news & expert analysis</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-full text-slate-400">
               <Newspaper size={20} />
            </div>
         </div>

         {/* Filter Chips */}
         <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wide transition-all whitespace-nowrap
                  ${activeFilter === filter 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'bg-white border border-slate-200 text-slate-500'
                  }`}
              >
                {filter}
              </button>
            ))}
         </div>
      </motion.div>

      {/* 2. News Feed */}
      <div className="px-5 mt-6 space-y-6">
        {newsItems.map((item, index) => (
          <NewsCard key={item.id} item={item} index={index} />
        ))}
      </div>

      {/* 3. "End of List" Indicator */}
      <motion.div variants={itemVariants} className="mt-8 text-center pb-6">
         <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">You are up to date</p>
      </motion.div>

    </motion.div>
  );
};

// --- Sub-Components ---

const NewsCard = ({ item }) => {
  const isAlert = item.type === 'alert';

  return (
    <motion.div variants={itemVariants} className="relative pl-4 group">
      
      {/* Timeline Line */}
      <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-slate-200 group-last:bg-transparent"></div>
      {/* Timeline Dot */}
      <div className={`absolute left-[-2.5px] top-2 w-1.5 h-1.5 rounded-full ring-4 ring-slate-50 ${isAlert ? 'bg-red-500' : 'bg-slate-300'}`}></div>

      <div className={`rounded-xl p-4 border transition-all duration-300 hover:shadow-lg
        ${isAlert 
          ? 'bg-red-50 border-red-100 shadow-sm' 
          : 'bg-white border-slate-100 shadow-sm'
        }`}
      >
        {/* Card Header: Tag & Time */}
        <div className="flex justify-between items-center mb-3">
          <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md
            ${isAlert ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-500'}`}
          >
            {item.category}
          </span>
          <div className="flex items-center gap-1 text-slate-400">
            <Clock size={10} />
            <span className="text-[10px] font-medium">{item.time}</span>
          </div>
        </div>

        {/* Content */}
        <h3 className={`text-lg font-bold leading-tight mb-2 ${isAlert ? 'text-red-900' : 'text-slate-800'}`}>
          {item.title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          {item.summary}
        </p>

        {/* Footer Action */}
        <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-slate-900 group cursor-pointer">
           Read Full Story 
           <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
        </div>

      </div>
    </motion.div>
  );
};

export default Updates;