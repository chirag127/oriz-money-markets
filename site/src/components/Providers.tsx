import { AdsProvider } from '@chirag127/ads';
import type { ReactNode } from 'react';

/** Ads stay off until NEXT_PUBLIC_ADS_ENABLED and NEXT_PUBLIC_ADSENSE_CLIENT are set at build time. */
export function Providers({ children }: { readonly children: ReactNode }) {
  return (
    <AdsProvider
      enabled={import.meta.env.PUBLIC_ADS_ENABLED}
      client={import.meta.env.PUBLIC_ADSENSE_CLIENT}
    >
      {children}
    </AdsProvider>
  );
}
