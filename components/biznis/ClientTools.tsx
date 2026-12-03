'use client';

import dynamic from 'next/dynamic';

// The tools read localStorage / window.location on first render (saved progress, ?src=), exactly
// like on nexa.mk — so they render in the browser only.
const loading = () => <p style={{ textAlign: 'center', color: '#6b7280', padding: '80px 0' }}>Се вчитува…</p>;

export const BusinessTest = dynamic(() => import('./BusinessTest'), { ssr: false, loading });
export const BusinessTestShared = dynamic(() => import('./BusinessTestShared'), { ssr: false, loading });
export const BusinessValuation = dynamic(() => import('./BusinessValuation'), { ssr: false, loading });
