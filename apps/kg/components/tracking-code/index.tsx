import Script from 'next/script';
import React from 'react';

export default function TrackingCode() {
  return (
    <>
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-YWYY60L1FX"
      />
      <Script>
        {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  
    gtag('config', 'G-YWYY60L1FX');
  `}
      </Script>
    </>
  );
}
