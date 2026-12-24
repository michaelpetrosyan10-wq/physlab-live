import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, National_Park, STIX_Two_Text } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import { THEME_KEY } from "@/lib/theme-key";
import "./globals.css";

// next/font downloads these at build time and serves them from this site, so
// nothing is requested from Google on a school network.
const nationalPark = National_Park({ variable: "--font-national-park", subsets: ["latin"] });
const atkinson = Atkinson_Hyperlegible_Next({ variable: "--font-atkinson", subsets: ["latin"] });
/** Only for math symbols and equations. */
const stix = STIX_Two_Text({
  variable: "--font-stix",
  subsets: ["latin", "greek"],
  style: ["normal", "italic"],
  preload: false,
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
    { media: "(prefers-color-scheme: dark)", color: "#0f2c33" },
  ],
};

/** Sets the theme before the first paint, so dark mode never flashes white. */
const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}")}catch(e){}
if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nationalPark.variable} ${atkinson.variable} ${stix.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-dvh font-sans text-[17px] leading-[1.55]">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
