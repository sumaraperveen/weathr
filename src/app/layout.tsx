import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Weather Updates",
  description: "Simple Weather Updates Website",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-blue-50 text-gray-900">
        <header className="bg-blue-600 text-white p-4 text-center font-bold text-xl">
          Weather Updates
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
