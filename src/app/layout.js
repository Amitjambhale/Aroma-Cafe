
import Navbar from "@/components/Navbar/Navbar";
import "./globals.css";
import Footer from "@/components/Footer/Footer";
import Loader from "@/components/Loader/Loader";


export const metadata = {
  title: "Aroma Cafe",
  description: "A high-end 3D aesthetic cafe",
  icons: {
    icon: '/logo2.png', // Aapki public folder wali image ka rasta
    shortcut: '/logo2.png',
    apple: '/logo2.png',
  },
};

export default function RootLayout({ children }) {
  return (
    /* suppressHydrationWarning yahan add karna zaroori hai */
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>

      {/* overflowX ko style ki jagah globals.css mein handle karna zyada safe hota hai hydration ke liye */}
      <body>
        <Loader/>
        <Navbar />

        <main className="page-wrapper">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}