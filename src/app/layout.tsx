import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, STIX_Two_Text } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import { THEME_KEY } from "@/lib/theme-key";
import "./globals.css";

// next/font downloads these at build time and serves them from this site, so
// nothing is requested from Google on a school network.
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin", "greek"],
  weight: ["400", "500", "600"],
});
const stix = STIX_Two_Text({
  variable: "--font-stix",
  subsets: ["latin", "greek"],
  style: ["normal", "italic"],
});

const title = "PhysLab Live: interactive physics simulations for the classroom";
const description =
  "Free interactive physics simulations for first-year physics: motion, forces, energy, momentum, orbits, waves, circuits and light. Students join with a code. No accounts.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | PhysLab Live" },
  description,
  openGraph: { title, description, siteName: "PhysLab Live", type: "website" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#16211c" },
  ],
};

/** Sets the theme before the first paint, so dark mode never flashes white. */
const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}")}catch(e){}
if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plexSans.variable} ${stix.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-dvh font-sans text-[15px] leading-normal">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
