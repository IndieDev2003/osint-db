import React from "react";
import Header from "./_components/Header";
import '@/app/globals.css'
import DashSidebar from "./_components/DashSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={` h-full antialiased`}>
      <body className="min-h-full flex flex-col w-screen">
        <SidebarProvider>
          <DashSidebar />

          <div className="w-full">
            <div className="flex flex-row">
              {/* <SidebarTrigger /> */}
              <Header />
            </div>
            {children}
          </div>
        </SidebarProvider>
      </body>
    </html>
  );
}