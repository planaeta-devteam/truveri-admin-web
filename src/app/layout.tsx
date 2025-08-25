import type { Metadata } from "next";
import "./globals.css";
import ReactQueryProvider from "@/provider/query";
import { pretendard } from "@/fonts";

export const metadata: Metadata = {
  title: "Truveri | Admin",
  description: "Truveri Admin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${pretendard.className}`}>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}
