import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Clock, Activity, ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } },
};

// --- Data ---
const tableData = [
  // Removed "Gold MCX" from here as it is now in the Main Board
  { type: 'section', title: 'SPOT MARKET (995/999)' }, 
  { type: 'header', col1: 'PURITY', col2: 'BUY', col3: 'SELL' },
  { type: 'data', col1: 'Gold 999', col2: '72,423', col3: '72,550', trend: 'up' },
  { type: 'data', col1: 'Gold 99.5', col2: '71,900', col3: '72,100', trend: 'neutral' },
  { type: 'data', col1: 'Silver 999', col2: '83,400', col3: '83,900', trend: 'up' },
  
  { type: 'section', title: 'SILVER COINS' },
  { type: 'header', col1: 'ITEM', col2: 'MMTC', col3: 'KUNDAN' },
  { type: 'data', col1: '10g Coin Silver', col2: '74,500', col3: '74,800' },
  { type: 'data', col1: '10g Coin', col2: '74,500', col3: '74,800' },

  { type: 'section', title: 'GOLD COINS' },
  { type: 'header', col1: 'ITEM', col2: 'MMTC', col3: 'KUNDAN' },
  { type: 'data', col1: '10g Coin Gold', col2: '74,500', col3: '74,800' },
  { type: 'data', col1: '10g Coin', col2: '74,500', col3: '74,800' },
];

const LiveRate = () => {
  return (
    <motion.div 
      className="space-y-5 pb-24 bg-gray-50/50 min-h-full font-sans text-slate-900"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      
      {/* 1. Header is managed by your layout/parent component */}

      {/* 2. News Ticker */}
      <motion.div variants={itemVariants} className="px-4 pt-2">
         <div className="bg-white border border-gray-200 rounded-full p-1 pl-1.5 flex items-center shadow-sm">
            <span className="bg-emerald-500 text-white text-[9px] font-bold px-2 py-1 rounded-full shrink-0 flex items-center gap-1">
               <Activity size={10} /> NEWS
            </span>
            <div className="flex-1 overflow-hidden relative h-4 ml-2">
               <motion.div 
                  className="absolute whitespace-nowrap text-xs font-medium text-slate-900 top-0.5"
                  animate={{ x: ["100%", "-100%"] }}
                  transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
               >
                  MCX Gold futures hit lifetime high • Silver trends bullish • Bulk order discounts available for registered dealers
               </motion.div>
            </div>
         </div>
      </motion.div>

      {/* 3. NEW: Future Rate Board (Like the uploaded image) */}
     

      {/* 4. Hero Cards - Spot & USD */}
      <motion.div className="grid grid-cols-2 gap-3 px-4" variants={containerVariants}>
        <HeroCard label="SPOT GOLD" value="72,432" trend="up" change="+210" />
        <HeroCard label="USD / INR" value="83.50" trend="neutral" change="0.00" />
      </motion.div>

      {/* 5. Market Time & Status */}
      <motion.div variants={itemVariants} className="px-4">
        <div className="bg-white border border-gray-200 rounded-xl p-3 flex justify-between items-center shadow-sm">
           <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trading Session</span>
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                 <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                 Open Market
              </span>
           </div>
           
           <div className="h-8 w-px bg-gray-100"></div>

           <div className="text-right">
              <div className="flex items-center justify-end gap-1 text-slate-500">
                 <Clock size={12} />
                 <span className="text-[10px] font-medium">12:30:45 PM</span>
              </div>
              <div className="text-xs font-mono font-medium text-slate-400">
                 12 JAN 2026
              </div>
           </div>
        </div>
      </motion.div>
       <motion.div variants={itemVariants} className="px-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="bg-white text-slate-500 border-gray-200 shadow-sm  flex justify-between px-4 py-3">
                <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    Future Rate
                </span>
                <div className="flex gap-8 pr-2">
                    <span className="text-xs font-bold uppercase tracking-widest w-16 text-right">Bid</span>
                    <span className="text-xs font-bold uppercase tracking-widest w-16 text-right">Ask</span>
                </div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-100">
                <FutureRow 
                    label="GOLD MCX" 
                    bid="72,432" 
                    ask="72,450" 
                    low="72,100" 
                    high="72,900" 
                    trend="up"
                />
                <FutureRow 
                    label="SILVER MCX" 
                    bid="83,400" 
                    ask="83,900" 
                    low="82,500" 
                    high="84,200" 
                    trend="down"
                />
            </div>
        </div>
      </motion.div>

      {/* 6. Main Data Table - Clean Enterprise Look */}
      <motion.div variants={itemVariants} className="px-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] overflow-hidden">
          <table className="w-full text-left">
            <tbody>
              {tableData.map((row, index) => (
                <TableRow key={index} row={row} />
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

    </motion.div>
  );
};

// --- Sub-Components ---

// NEW: Future Row Component (Matches the image logic)
const FutureRow = ({ label, bid, ask, low, high, trend }) => {
    const isUp = trend === 'up';
    return (
        <div className="flex justify-between items-center px-4 py-4 group hover:bg-slate-50 transition-colors">
            {/* Label */}
            <div className="flex flex-col">
                <span className="text-sm font-black text-slate-900 tracking-tight">{label}</span>
            </div>

            {/* Values */}
            <div className="flex gap-8">
                {/* BID Block */}
                <div className="flex flex-col items-end w-16">
                    <span className="text-base font-bold text-slate-900 font-mono tracking-tight">{bid}</span>
                    <span className="text-[10px] font-medium text-slate-500 flex items-center gap-1">
                        L: <span className="text-slate-700 font-bold">{low}</span>
                    </span>
                </div>

                {/* ASK Block */}
                <div className="flex flex-col items-end w-16">
                    <span className={`text-base font-bold font-mono tracking-tight ${isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {ask}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500 flex items-center gap-1">
                        H: <span className="text-slate-700 font-bold">{high}</span>
                    </span>
                </div>
            </div>
        </div>
    );
};

const HeroCard = ({ label, value, trend, change }) => {
  const isUp = trend === 'up';
  const isDown = trend === 'down';
  
  return (
    <motion.div 
      variants={itemVariants}
      whileTap={{ scale: 0.98 }}
      className="bg-white border border-gray-200 rounded-xl p-3 flex flex-col justify-between h-20 shadow-[0_2px_8px_rgba(0,0,0,0.04)] relative overflow-hidden group"
    >
      <div className="relative z-10 flex justify-between items-start">
         <div className="flex flex-col">
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">{label}</span>
             <span className="text-lg font-bold text-slate-900 tracking-tight leading-none mt-1 font-mono">{value}</span>
         </div>
         <div className={`text-[10px] font-bold flex flex-col items-end ${isUp ? 'text-emerald-600' : isDown ? 'text-rose-600' : 'text-slate-400'}`}>
             {isUp ? <TrendingUp size={16} /> : isDown ? <TrendingDown size={16} /> : <Activity size={16} />}
             <span className="mt-1">{change}</span>
         </div>
      </div>
    </motion.div>
  );
};

const TableRow = ({ row }) => {
  if (row.type === 'section') {
    return (
      <tr className="bg-slate-50 border-y border-gray-200">
        <td colSpan="3" className="py-2 px-4">
           <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-slate-400"></span>
              {row.title}
           </span>
        </td>
      </tr>
    );
  }

  if (row.type === 'header') {
    return (
      <tr className="bg-white border-b border-gray-100">
        <th className="py-2 px-4 text-left text-[9px] font-bold text-slate-400 uppercase tracking-wider">{row.col1}</th>
        <th className="py-2 px-4 text-right text-[9px] font-bold text-slate-400 uppercase tracking-wider">{row.col2}</th>
        <th className="py-2 px-4 text-right text-[9px] font-bold text-slate-400 uppercase tracking-wider">{row.col3}</th>
      </tr>
    );
  }

  const isUp = row.trend === 'up';
  const isDown = row.trend === 'down';
  
  return (
    <tr className="border-b border-gray-100 last:border-0 hover:bg-slate-50 transition-colors group cursor-pointer">
      <td className="py-3 px-4">
        <div className="font-bold text-slate-800 text-xs md:text-sm">{row.col1}</div>
      </td>
      <td className="py-3 px-4 text-right">
        <div className="font-mono font-semibold text-xs md:text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{row.col2}</div>
      </td>
      <td className="py-3 px-4 text-right">
        <div className={`font-mono font-bold text-xs md:text-sm flex items-center justify-end gap-1
          ${isUp ? 'text-emerald-600' : isDown ? 'text-rose-600' : 'text-slate-800'}`}>
          {row.col3}
        </div>
      </td>
    </tr>
  );
};

export default LiveRate;