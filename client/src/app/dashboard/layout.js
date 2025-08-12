import { Geist, Geist_Mono } from "next/font/google";

import Left_Sidebar from "../../components/sidebarLeft/Left_main";
import Right_sidebar from "../../components/sidebarRight/Right_main";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <link rel="icon" type="image/png" href="/logoOne.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex min-h-screen">
          <div className="w-[300px]">
            <Left_Sidebar />
          </div>
          <div className="flex-1">{children}</div>
          <div className="w-[300px]">
            <Right_sidebar />
          </div>
        </div>
      </body>
    </html>
  );
}
