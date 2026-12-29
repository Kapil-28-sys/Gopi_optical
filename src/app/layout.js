import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import "lenis/dist/lenis.css";

export const metadata = {
  title: "Gopi Opticals | Find your frame",
  description: "Discover eyeglasses, sunglasses and optical styles at Gopi Opticals.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning><SmoothScrollProvider><Header />{children}<Footer /></SmoothScrollProvider></body>
    </html>
  );
}
