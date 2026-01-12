import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "Travel Guide Website",
  description: "Travel, Travel_Guide Best Travel Guides",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased w-screen h-screen bg-black`}
      >
        <Navbar></Navbar>
        {children}
      </body>
    </html>
  );
}
