import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, TrendingUp, Landmark, Phone } from 'lucide-react';

const tabs = [
  { id: 'live', path: '/', label: 'Market', icon: Home },
  { id: 'updates', path: '/updates', label: 'Updates', icon: TrendingUp },
  { id: 'bank', path: '/bank-details', label: 'Bank', icon: Landmark },
  { id: 'contact', path: '/contact-us', label: 'Support', icon: Phone },
];

const BottomNav = () => {
  return (
    // CHANGE APPLIED HERE:
    // 1. 'left-1/2 -translate-x-1/2': Centers the bar horizontally.
    // 2. 'w-full max-w-md': Forces it to match the standard mobile width (448px) instead of full screen.
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 bg-white border-t border-slate-200 pb-0 shadow-lg shadow-slate-200/50">
      <div className="flex justify-between items-center h-[60px] px-6">
        {tabs.map((tab) => (
          <NavButton key={tab.id} tab={tab} />
        ))}
      </div>
    </div>
  );
};

const NavButton = ({ tab }) => {
  return (
    <NavLink
      to={tab.path}
      className={({ isActive }) =>
        `flex-1 flex flex-col items-center justify-center h-full gap-1 transition-colors duration-200 select-none -webkit-tap-highlight-color-transparent group
         ${isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'}`
      }
    >
      {({ isActive }) => (
        <>
          {/* Icon Container */}
          <div className="relative">
             <motion.div
               animate={{ 
                 scale: isActive ? 1.05 : 1,
                 y: isActive ? -1 : 0
               }}
               transition={{ type: "spring", stiffness: 400, damping: 20 }}
             >
                <tab.icon 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 2} 
                />
             </motion.div>
             
             {/* Amber Dot for Active State */}
             {isActive && (
               <motion.div 
                 layoutId="activeDot"
                 className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full border-2 border-white"
               />
             )}
          </div>

          {/* Text Label */}
          <span className={`text-[10px] tracking-wide ${isActive ? 'font-bold' : 'font-medium'}`}>
            {tab.label}
          </span>
        </>
      )}
    </NavLink>
  );
};

export default BottomNav;