// Prebid.js Header Bidding Configuration
// This file contains the setup for Prebid.js integration

export interface AdUnit {
  code: string;
  mediaTypes: {
    banner?: {
      sizes: number[][];
    };
  };
  bids: Bid[];
}

export interface Bid {
  bidder: string;
  params: Record<string, unknown>;
}

// Ad slot configurations - customize these with your actual ad unit codes
export const AD_SLOTS = {
  HEADER_BANNER: 'div-header-banner',
  SIDEBAR_TOP: 'div-sidebar-top',
  SIDEBAR_BOTTOM: 'div-sidebar-bottom',
  IN_ARTICLE: 'div-in-article',
  FOOTER_BANNER: 'div-footer-banner',
  LEADERBOARD: 'div-leaderboard',
} as const;

// Ad sizes
export const AD_SIZES = {
  LEADERBOARD: [[728, 90], [970, 90]],
  MEDIUM_RECTANGLE: [[300, 250], [336, 280]],
  WIDE_SKYSCRAPER: [[160, 600], [300, 600]],
  MOBILE_BANNER: [[320, 50], [320, 100]],
  BILLBOARD: [[970, 250]],
} as const;

// Prebid.js configuration
export const PREBID_CONFIG = {
  debug: process.env.NODE_ENV === 'development',
  enableSendAllBids: true,
  priceGranularity: 'medium',
  bidderTimeout: 1500,
  useBidCache: true,
  publisherDomain: typeof window !== 'undefined' ? window.location.hostname : '',
  
  // GDPR/Privacy settings
  consentManagement: {
    gdpr: {
      cmpApi: 'iab',
      timeout: 8000,
      defaultGdprScope: true,
    },
    usp: {
      cmpApi: 'iab',
      timeout: 100,
    },
  },
};

// Example ad units configuration
// Replace bidder params with your actual account details
export const getAdUnits = (): AdUnit[] => [
  {
    code: AD_SLOTS.LEADERBOARD,
    mediaTypes: {
      banner: {
        sizes: [[728, 90], [970, 90], [970, 250]],
      },
    },
    bids: [
      {
        bidder: 'appnexus',
        params: {
          placementId: 'YOUR_APPNEXUS_PLACEMENT_ID',
        },
      },
      {
        bidder: 'rubicon',
        params: {
          accountId: 'YOUR_RUBICON_ACCOUNT_ID',
          siteId: 'YOUR_RUBICON_SITE_ID',
          zoneId: 'YOUR_RUBICON_ZONE_ID',
        },
      },
      {
        bidder: 'pubmatic',
        params: {
          publisherId: 'YOUR_PUBMATIC_PUBLISHER_ID',
          adSlot: 'YOUR_PUBMATIC_AD_SLOT',
        },
      },
    ],
  },
  {
    code: AD_SLOTS.SIDEBAR_TOP,
    mediaTypes: {
      banner: {
        sizes: [[300, 250], [336, 280]],
      },
    },
    bids: [
      {
        bidder: 'appnexus',
        params: {
          placementId: 'YOUR_APPNEXUS_PLACEMENT_ID',
        },
      },
      {
        bidder: 'rubicon',
        params: {
          accountId: 'YOUR_RUBICON_ACCOUNT_ID',
          siteId: 'YOUR_RUBICON_SITE_ID',
          zoneId: 'YOUR_RUBICON_ZONE_ID',
        },
      },
    ],
  },
  {
    code: AD_SLOTS.IN_ARTICLE,
    mediaTypes: {
      banner: {
        sizes: [[300, 250], [336, 280], [728, 90]],
      },
    },
    bids: [
      {
        bidder: 'appnexus',
        params: {
          placementId: 'YOUR_APPNEXUS_PLACEMENT_ID',
        },
      },
    ],
  },
];

// Initialize Prebid.js
export const initPrebid = (): void => {
  if (typeof window === 'undefined') return;

  // @ts-expect-error - pbjs is loaded via script
  window.pbjs = window.pbjs || {};
  // @ts-expect-error - pbjs queue
  window.pbjs.que = window.pbjs.que || [];

  // @ts-expect-error - pbjs queue push
  window.pbjs.que.push(() => {
    // @ts-expect-error - pbjs setConfig
    window.pbjs.setConfig(PREBID_CONFIG);
    
    // @ts-expect-error - pbjs addAdUnits
    window.pbjs.addAdUnits(getAdUnits());
  });
};

// Request bids for specific ad units
export const requestBids = (adUnitCodes: string[], callback: () => void): void => {
  if (typeof window === 'undefined') return;

  // @ts-expect-error - pbjs
  window.pbjs.que.push(() => {
    // @ts-expect-error - pbjs requestBids
    window.pbjs.requestBids({
      adUnitCodes,
      bidsBackHandler: callback,
    });
  });
};

// Render ad to a specific slot
export const renderAd = (slotId: string): void => {
  if (typeof window === 'undefined') return;

  // @ts-expect-error - pbjs
  window.pbjs.que.push(() => {
    // @ts-expect-error - pbjs setTargetingForGPTAsync
    window.pbjs.setTargetingForGPTAsync([slotId]);
    
    // @ts-expect-error - googletag
    if (window.googletag && window.googletag.cmd) {
      // @ts-expect-error - googletag
      window.googletag.cmd.push(() => {
        // @ts-expect-error - googletag
        window.googletag.pubads().refresh();
      });
    }
  });
};
