import type { Metadata } from "next";
import { Navbar, NavbarActions, NavbarBrand } from "@/components/ui/navbar";
import { ActionButton } from "@/components/ui/action-button";
import { LANDING_META } from "@/components/landing/landing.data";
import {
	BottomCtaSection,
	HeroSection,
	HowItWorksSection,
	LandingFooter,
	ValuePillarsSection,
} from "@/components/landing/landing-sections";
import { FaqSection } from "@/components/landing/faq-section";

export const metadata: Metadata = {
	title: LANDING_META.title,
	description: LANDING_META.description,
	openGraph: {
		title: LANDING_META.title,
		description: LANDING_META.description,
		siteName: LANDING_META.siteName,
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: LANDING_META.title,
		description: LANDING_META.description,
	},
};

export default function Home() {
	return (
		<div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#F8FAFC] text-[#0F172A]">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-0 z-0 h-130 bg-[radial-gradient(ellipse_65%_55%_at_50%_-10%,rgba(5,150,105,0.11),transparent)]"
			/>

			<Navbar>
				<NavbarBrand />
				<NavbarActions>
					<ActionButton
						href="/login"
						label="Sign In"
						variant="outlined"
						size="sm"
						fullWidth={false}
					/>
					<ActionButton
						href="/register"
						label="Start Free"
						variant="primary"
						size="sm"
						fullWidth={false}
					/>
				</NavbarActions>
			</Navbar>

			<main className="relative z-10 flex-1">
				<HeroSection />
				<HowItWorksSection />
				<ValuePillarsSection />
				<FaqSection />
				<BottomCtaSection />
			</main>

			<LandingFooter />
		</div>
	);
}
