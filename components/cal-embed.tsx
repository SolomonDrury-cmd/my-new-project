'use client'

import { useEffect } from 'react'
import Script from 'next/script'

declare global {
  interface Window {
    Cal?: (...args: unknown[]) => void
  }
}

const CAL_LINK = 'solomon-drury-ptqfyt/sp-api-audit-consultation'

export function CalInlineEmbed() {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.Cal) {
      window.Cal('inline', {
        elementOrSelector: '#cal-inline-embed',
        calLink: CAL_LINK,
        config: { layout: 'month_view' },
      })
      window.Cal('ui', { hideEventTypeDetails: false, layout: 'month_view' })
    }
  }, [])

  return (
    <>
      <Script
        id="cal-embed-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(C,A,L){
              let p=function(a,ar){a.q.push(ar)};
              let d=C.document;
              C.Cal=C.Cal||function(){
                let cal=C.Cal;
                let ar=arguments;
                if(!cal.loaded){
                  cal.ns={};cal.q=cal.q||[];
                  d.head.appendChild(d.createElement("script")).src=A;
                  cal.loaded=true;
                }
                if(ar[0]===L){
                  const api=function(){p(api,arguments)};
                  const namespace=ar[1];api.q=api.q||[];
                  if(typeof namespace==="string"){
                    cal.ns[namespace]=cal.ns[namespace]||api;
                    p(cal.ns[namespace],ar);p(cal,["initNamespace",namespace]);
                  }else p(cal,ar);return;
                }
                p(cal,ar);
              };
            })(window,"https://cal.eu/embed/embed.js","init");
            Cal("init",{origin:"https://cal.eu"});
            Cal("inline",{
              elementOrSelector:"#cal-inline-embed",
              calLink:"${CAL_LINK}",
              config:{layout:"month_view"}
            });
            Cal("ui",{"hideEventTypeDetails":false,"layout":"month_view"});
          `,
        }}
      />
      <div
        id="cal-inline-embed"
        style={{ minHeight: '600px', width: '100%' }}
      />
    </>
  )
}
