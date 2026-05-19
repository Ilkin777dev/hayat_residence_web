import Script from "next/script";
import localFont from "next/font/local"
import "./globals.css";
import "./responsive.css"

const gothamFont = localFont({
  src: [
    {
      path: "../../public/fonts/gotham_book.woff2",
      weight: "400",
    },
    {
      path: "../../public/fonts/gotham_bold.woff2",
      weight: "700",
    }
  ],
  variable: "--gotham-font"
});

export const metadata = {
  title: "Hayat Residence",
  description: "Hayat Residence",
  verification: {
    google: 'o4N20X6LMBvzZ0WVLFGESTJVzKdijIGig0HYgQ1goms',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${gothamFont.variable}`}>
      <body>
        {children}
        {/* Yandex Metrika */}
<Script id="yandex-metrika" strategy="afterInteractive">
  {`
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {
          if (document.scripts[j].src === r) { return; }
        }
        k=e.createElement(t),
        a=e.getElementsByTagName(t)[0],
        k.async=1,
        k.src=r,
        a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=109300193', 'ym');

    ym(109300193, 'init', {
        ssr:true,
        webvisor:true,
        clickmap:true,
        ecommerce:"dataLayer",
        referrer: document.referrer,
        url: location.href,
        accurateTrackBounce:true,
        trackLinks:true
    });
  `}
</Script>

<noscript>
  <div>
    <img
      src="https://mc.yandex.ru/watch/109300193"
      style={{ position: "absolute", left: "-9999px" }}
      alt=""
    />
  </div>
</noscript>
        </body>
    </html>
  );
}
