import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

// Paste the code from Google Search Console here (HTML tag method) to verify the site.
const GOOGLE_VERIFICATION = "AnRTOZEhzrphbOxzdjVvu6dptOWYqEfbc8d8z5imPB4";

export const metadata: Metadata = {
  metadataBase: new URL("https://samuel-oluokun-site.vercel.app"),
  alternates: { canonical: "/" },
  title: "Samuel Oluokun — Product Designer & Developer",
  description:
    "I design digital products, and I build them. UI/UX design, web and mobile development for startups, schools and organisations.",
  ...(GOOGLE_VERIFICATION ? { verification: { google: GOOGLE_VERIFICATION } } : {}),
  openGraph: {
    title: "Samuel Oluokun — Product Designer & Developer",
    description: "Design and development for web and mobile products. Based in Ibadan, working worldwide.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}})()`,
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
