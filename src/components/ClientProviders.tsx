"use client";

import { useEffect } from "react";
import Script from "next/script";
import { useConsentStore, useHasConsent } from "@/store/consentStore";
import CookieConsent from "@/app/[locale]/(main)/cookie-consent";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  const { initialize } = useConsentStore();

  // Initialize the store on component mount (client-side only)
  useEffect(() => {
    initialize();
  }, [initialize]);

  // Get individual consent states
  const hasAnalyticsConsent = useHasConsent("analytics");
  const hasMarketingConsent = useHasConsent("marketing");
  const hasAdvertisingConsent = useHasConsent("advertising");
  const hasFunctionalConsent = useHasConsent("functional");

  return (
    <>
      {/* The rest of your application */}
      {children}

      {/* The CookieConsent component */}
      <CookieConsent />

      {/* Conditionally render scripts based on consent */}
      {hasAnalyticsConsent && (
        <>
          {/* Google Analytics */}
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          />
          <Script
            id="google-analytics-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                  page_title: document.title,
                  page_location: window.location.href,
                  anonymize_ip: true,
                  allow_google_signals: false,
                  allow_ad_personalization_signals: false
                });
              `,
            }}
          />

          {/* Microsoft Clarity */}
          <Script
            id="microsoft-clarity"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_ID}");
              `,
            }}
          />

          {/* Hotjar */}
          <Script
            id="hotjar"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(h,o,t,j,a,r){
                    h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                    h._hjSettings={hjid:${process.env.NEXT_PUBLIC_HOTJAR_ID},hjsv:6};
                    a=o.getElementsByTagName('head')[0];
                    r=o.createElement('script');r.async=1;
                    r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                    a.appendChild(r);
                })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
              `,
            }}
          />
        </>
      )}

      {/* Marketing/Advertising Scripts */}
      {hasMarketingConsent && (
        <>
          {/* Facebook Pixel */}
          <Script
            id="facebook-pixel"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${process.env.NEXT_PUBLIC_FB_PIXEL_ID}');
                fbq('track', 'PageView');
              `,
            }}
          />

          {/* LinkedIn Insight Tag */}
          <Script
            id="linkedin-insight"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                _linkedin_partner_id = "${process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID}";
                window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
                window._linkedin_data_partner_ids.push(_linkedin_partner_id);
                (function(l) {
                if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
                window.lintrk.q=[]}
                var s = document.getElementsByTagName("script")[0];
                var b = document.createElement("script");
                b.type = "text/javascript";b.async = true;
                b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
                s.parentNode.insertBefore(b, s);})(window.lintrk);
              `,
            }}
          />
        </>
      )}

      {/* Advertising Scripts */}
      {hasAdvertisingConsent && (
        <>
          {/* Google Ads */}
          <Script
            id="google-ads"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ADS_ID}`}
          />
          <Script
            id="google-ads-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ADS_ID}');
              `,
            }}
          />
        </>
      )}

      {/* Functional Scripts */}
      {hasFunctionalConsent && (
        <>
          {/* Intercom or other chat widgets */}
          <Script
            id="intercom"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.intercomSettings = {
                  app_id: "${process.env.NEXT_PUBLIC_INTERCOM_APP_ID}",
                  hide_default_launcher: true
                };
                (function(){var w=window;var ic=w.Intercom;if(typeof ic==="function"){ic('reattach_activator');ic('update',w.intercomSettings);}else{var d=document;var i=function(){i.c(arguments);};i.q=[];i.c=function(args){i.q.push(args);};w.Intercom=i;var l=function(){var s=d.createElement('script');s.type='text/javascript';s.async=true;s.src='https://widget.intercom.io/widget/' + "${process.env.NEXT_PUBLIC_INTERCOM_APP_ID}";var x=d.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x);};if(w.attachEvent){w.attachEvent('onload',l);}else{w.addEventListener('load',l,false);}}})();
              `,
            }}
          />

          {/* Drift or other functional scripts */}
          <Script
            id="drift"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                !function() {
                  var t = window.driftt = window.drift = window.driftt || [];
                  if (!t.init) {
                    if (t.invoked) return void (window.console && console.error && console.error("Drift snippet included twice."));
                    t.invoked = !0, t.methods = [ "identify", "config", "track", "reset", "debug", "show", "ping", "page", "hide", "off", "on" ];
                    t.factory = function(e) {
                      return function() {
                        var n = Array.prototype.slice.call(arguments);
                        return n.unshift(e), t.push(n), t;
                      };
                    };
                    for (var e = 0; e < t.methods.length; e++) {
                      var f = t.methods[e];
                      t[f] = t.factory(f);
                    }
                    t.load = function(t) {
                      var e = 3e5, n = Math.ceil(new Date() / e) * e, o = document.createElement("script");
                      o.type = "text/javascript", o.async = !0, o.crossorigin = "anonymous", o.src = "https://js.driftt.com/include/" + n + "/" + t + ".js";
                      var i = document.getElementsByTagName("script")[0];
                      i.parentNode.insertBefore(o, i);
                    };
                  }
                }();
                drift.SNIPPET_VERSION = '0.3.1';
                drift.load('${process.env.NEXT_PUBLIC_DRIFT_ID}');
              `,
            }}
          />
        </>
      )}

      {/* Necessary scripts that always load */}
      {/* These scripts are essential for the website to function */}
      <Script
        id="essential-scripts"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            // Essential functionality that doesn't track users
            // For example, error monitoring without personal data
            console.log('Essential scripts loaded');
          `,
        }}
      />
    </>
  );
}
