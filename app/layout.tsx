import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Auth0Provider } from "@auth0/nextjs-auth0";
import { auth0 } from "@/lib/auth0";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ClimateOS | Decision Engine",
  description: "Next-generation climate impact decision engine powered by Gemini.",
};

import GlobalNav from "@/components/GlobalNav";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth0.getSession();

  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className={cn(inter.className, "min-h-full flex flex-col bg-white antialiased")} suppressHydrationWarning>
        <Auth0Provider user={session?.user}>
          <GlobalNav />
          <main className="flex-1">
            {children}
          </main>
        </Auth0Provider>
      </body>
    </html>
  );
}
