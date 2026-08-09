import React from 'react';

const StatCard = ({ title, value, icon: Icon }) => {
  return (
    <div className="p-6 bg-white border border-[#E2DDD5] rounded-none shadow-xs transition-all hover:border-[#1E3B2B]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-[#64635E] uppercase tracking-wider">{title}</p>
          <h4 className="font-serif text-3xl font-bold text-[#18181B] mt-1 tracking-tight">{value}</h4>
        </div>
        <div className="w-10 h-10 rounded-sm bg-[#F7F4EE] border border-[#E2DDD5] text-[#1E3B2B] flex items-center justify-center">
          <Icon size={20} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
