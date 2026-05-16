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
      <body>{children}</body>
    </html>
  );
}
