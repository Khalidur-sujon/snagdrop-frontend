import type { Metadata } from "next";
import { JetBrains_Mono, Geist } from "next/font/google";
import { Toaster } from "sonner";
import { Providers } from "@/components/providers";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
	display: "swap",
});

export const metadata: Metadata = {
	title: "SnagDrop — Turn Promotional Deals into Instant Digital Vouchers",
	description:
		"Create promotional deals and let customers claim instant, verifiable digital vouchers in seconds.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={cn(jetbrainsMono.variable, "font-sans", geist.variable)}
		>
			<body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-emerald-100 selection:text-emerald-900">
				<Providers>{children}</Providers>
				<Toaster richColors position="top-right" />
			</body>
		</html>
	);
}
