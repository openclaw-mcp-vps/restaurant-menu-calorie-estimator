import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menu Calorie Estimator – Auto-Calculate Dish Calories",
  description: "Input your recipes and get accurate calorie calculations plus FDA-compliant nutrition labels for your restaurant menu."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="21684a4f-b03d-4e8d-97a5-01c5b2e2bf48"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
