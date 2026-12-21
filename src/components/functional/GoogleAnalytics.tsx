import Script from 'next/script'

import { GA_TAG_ID } from '@/lib/gtag'

// クライアント遷移ごとの page_view は自前で送らない。
// GA4 の拡張計測（ブラウザの履歴イベントに基づくページの変更）が送るので、自前で送ると重複の元になる
export function GoogleAnalytics() {
  return (
    <>
      <Script strategy="lazyOnload" src={`https://www.googletagmanager.com/gtag/js?id=${GA_TAG_ID}`} />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_TAG_ID}');
        `}
      </Script>
    </>
  )
}

export default GoogleAnalytics
