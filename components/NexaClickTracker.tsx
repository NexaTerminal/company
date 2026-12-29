'use client';

import { useEffect } from 'react';
import { track } from '@/lib/track';

/** Sends `nexa_tool_click` for every UTM-tagged link to nexa.mk (tool box, sidebar, About page). */
export default function NexaClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href*="//nexa.mk/"]') as HTMLAnchorElement | null;
      if (!link) return;
      const url = new URL(link.href);
      if (!url.searchParams.has('utm_source')) return;
      track('nexa_tool_click', {
        tool_path: url.pathname,
        article: url.searchParams.get('utm_campaign') ?? '',
        placement: url.searchParams.get('utm_content') ?? '',
        transport_type: 'beacon',
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
