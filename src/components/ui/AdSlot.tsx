'use client';

import { useEffect, useRef } from 'react';
import { AD_SLOTS } from '@/lib/prebid';

interface AdSlotProps {
  slotId: keyof typeof AD_SLOTS;
  className?: string;
  sizes?: string;
}

export default function AdSlot({ slotId, className = '', sizes = '300x250' }: AdSlotProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const slotCode = AD_SLOTS[slotId];

  useEffect(() => {
    // Initialize ad slot when component mounts
    if (typeof window !== 'undefined' && adRef.current) {
      // @ts-expect-error - pbjs global
      if (window.pbjs && window.pbjs.que) {
        // @ts-expect-error - pbjs queue
        window.pbjs.que.push(() => {
          // Request bids for this specific slot
          // @ts-expect-error - pbjs requestBids
          window.pbjs.requestBids({
            adUnitCodes: [slotCode],
            bidsBackHandler: () => {
              // @ts-expect-error - pbjs setTargetingForGPTAsync
              window.pbjs.setTargetingForGPTAsync([slotCode]);
            },
          });
        });
      }
    }
  }, [slotCode]);

  return (
    <div
      ref={adRef}
      id={slotCode}
      className={`ad-slot ${className}`}
      data-ad-slot={slotId}
      data-ad-sizes={sizes}
    >
      <div className="flex flex-col items-center justify-center p-4 text-center opacity-50">
        <div className="text-xs text-gray-400 mb-1">Advertisement</div>
        <div className="text-[10px] text-gray-500">{sizes}</div>
      </div>
    </div>
  );
}
