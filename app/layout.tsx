import type { Metadata, Viewport } from 'next'
import { DM_Sans, DM_Serif_Display } from 'next/font/google'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AnalyticsTracker } from '@/components/analytics-tracker'
import { RevealObserver } from '@/components/rr-reveal'
import { bebas, montserrat } from '@/components/home-fonts'

import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const dmSerif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-serif',
})

export const viewport: Viewport = {
  themeColor: '#00A7B7',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Reading Resolved | Specialized Dyslexia Tutoring',
  description:
    'Specialist one on one literacy intervention for children who find reading, spelling or math hard. Online or in person in Mississauga, with more than 25 years of experience.',
  openGraph: {
    title: 'Reading Resolved | Specialized Dyslexia Tutoring',
    description:
      'Specialist one on one literacy intervention for children who find reading hard. Online or in person in Mississauga, with more than 25 years of experience.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Lets the scroll in motion start before the page is painted */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if('IntersectionObserver' in window){document.documentElement.classList.add('rr-js')}`,
          }}
        />
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (/^(www\\.)?readingresolved\\.com$/.test(window.location.hostname)) {
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1165427342825340');
              fbq('track', 'PageView');
              }
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://www.facebook.com/tr?id=1165427342825340&ev=PageView&noscript=1"
          />
        </noscript>
        {/* End Meta Pixel Code */}
        <link rel="preload" href="/images/logo.png" as="image" />
        {/*
          The Meta pixel, Google tag and Tag Manager only load on
          readingresolved.com and www.readingresolved.com, so visits to test
          copies don't count as real traffic.
        */}
        {/*
          Google tag (gtag.js) - Google Ads: AW-442653461
          Rendered as raw <script> tags so they land in the server-rendered
          <head> on every page and load independently of React hydration.
          Do not convert these to next/script: `afterInteractive` injects into
          the body, which is what stopped Tag Assistant from detecting the tag.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (/^(www\\.)?readingresolved\\.com$/.test(window.location.hostname)) {
              var g=document.createElement('script');g.async=true;
              g.src='https://www.googletagmanager.com/gtag/js?id=AW-442653461';
              document.head.appendChild(g);
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', 'AW-442653461');
              }
            `,
          }}
        />
        {/* End Google tag (gtag.js) */}
        {/* Google Tag Manager - same raw-script treatment as the gtag above */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (/^(www\\.)?readingresolved\\.com$/.test(window.location.hostname)) {
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-MFK3C7XM');
              }
            `,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body
        className={`${dmSans.variable} ${dmSerif.variable} ${bebas.variable} ${montserrat.variable} font-sans antialiased`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MFK3C7XM"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <AnalyticsTracker />
        <RevealObserver />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
