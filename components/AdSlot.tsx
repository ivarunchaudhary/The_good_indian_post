import React from 'react';
import { AdProps } from '../types';

export const AdSlot: React.FC<AdProps> = ({ type, className = '' }) => {
  let sizeClass = '';
  let label = 'Advertisement';

  switch (type) {
    case 'banner':
      sizeClass = 'w-full h-32';
      break;
    case 'sidebar':
      sizeClass = 'w-full h-64';
      break;
    case 'in-content':
      sizeClass = 'w-full h-48';
      break;
  }

  return (
    <div className={`bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 text-sm my-6 ${sizeClass} ${className} transition-colors`}>
      <span className="uppercase tracking-widest text-xs font-semibold mb-2">Google Ads</span>
      <span>{label} Space</span>
    </div>
  );
};