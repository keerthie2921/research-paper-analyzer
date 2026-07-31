/**
 * @file src/components/common/SkeletonLoader.tsx
 * @description Reusable Shimmer Loading Skeleton UI for Cards, Lists, Tables & Charts
 */

import React from 'react';

interface SkeletonProps {
  type?: 'card' | 'list' | 'chart' | 'chat';
  count?: number;
}

export const SkeletonLoader: React.FC<SkeletonProps> = ({ type = 'card', count = 3 }) => {
  const items = Array.from({ length: count });

  if (type === 'list') {
    return (
      <div className="space-y-3 w-full">
        {items.map((_, i) => (
          <div
            key={i}
            className="p-4 rounded-[20px] bg-white border border-[#FFD8C2]/60 animate-pulse flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 flex-1">
              <div className="w-10 h-10 rounded-[14px] bg-gray-200 shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-3.5 bg-gray-200 rounded-full w-3/4" />
                <div className="h-2.5 bg-gray-100 rounded-full w-1/2" />
              </div>
            </div>
            <div className="w-16 h-7 bg-gray-100 rounded-[12px] shrink-0" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="p-6 rounded-[28px] bg-white border border-[#FFD8C2]/80 animate-pulse space-y-4 w-full">
        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
          <div className="h-4 bg-gray-200 rounded-full w-1/3" />
          <div className="h-3 bg-gray-100 rounded-full w-16" />
        </div>
        <div className="h-48 bg-gradient-to-t from-gray-100 to-gray-50 rounded-[20px] flex items-end p-4 gap-3">
          <div className="w-1/6 h-2/3 bg-gray-200 rounded-t-lg" />
          <div className="w-1/6 h-full bg-gray-200 rounded-t-lg" />
          <div className="w-1/6 h-1/2 bg-gray-200 rounded-t-lg" />
          <div className="w-1/6 h-4/5 bg-gray-200 rounded-t-lg" />
          <div className="w-1/6 h-1/3 bg-gray-200 rounded-t-lg" />
          <div className="w-1/6 h-3/4 bg-gray-200 rounded-t-lg" />
        </div>
      </div>
    );
  }

  if (type === 'chat') {
    return (
      <div className="space-y-4 w-full">
        <div className="p-4 rounded-[22px] bg-white border border-[#FFD8C2] animate-pulse space-y-2 max-w-md">
          <div className="h-3 bg-gray-200 rounded-full w-1/2" />
          <div className="h-2.5 bg-gray-100 rounded-full w-5/6" />
        </div>
        <div className="p-4 rounded-[22px] bg-[#FFF3EC] border border-[#FFD8C2] animate-pulse space-y-2 max-w-md ml-auto">
          <div className="h-3 bg-[#F28C82]/30 rounded-full w-2/3" />
          <div className="h-2.5 bg-[#F28C82]/20 rounded-full w-4/5" />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
      {items.map((_, i) => (
        <div
          key={i}
          className="p-6 rounded-[28px] bg-white border border-[#FFD8C2]/80 animate-pulse space-y-4"
        >
          <div className="flex justify-between items-center">
            <div className="w-10 h-10 rounded-[14px] bg-gray-200" />
            <div className="w-12 h-5 bg-gray-100 rounded-full" />
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded-full w-5/6" />
            <div className="h-3 bg-gray-100 rounded-full w-1/2" />
          </div>
          <div className="pt-2 border-t border-gray-100 flex justify-between items-center">
            <div className="h-3 bg-gray-100 rounded-full w-20" />
            <div className="w-8 h-8 bg-gray-100 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
};
