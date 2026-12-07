import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "Al-Tawheed Foundation | Health, Education & Human Welfare",
  description:
    "Al-Tawheed Foundation, Hyderabad: aesthetic and Hijamah wellness treatments, professional and academic courses, skill development and community welfare.",
  icons: { icon: "/logo.png" },
};

export const viewport = {
  themeColor: "#0d1a45",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
