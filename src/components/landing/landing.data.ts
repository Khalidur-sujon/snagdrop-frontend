import { Lock, QrCode, ReceiptText } from "lucide-react";

export const LANDING_META = {
	title: "SnagDrop — Share one deal link. Stop second claims.",
	description:
		"Make any deal a one time phone browser pass. Share one link, keep your limit, and check it once when buyers pay.",
	siteName: "SnagDrop",
	samplePass: {
		merchant: "Brew & Bean Roastery",
		offer: "20% off morning coffee",
		note: "Preview how Brew & Bean Roastery checks a 20% off morning coffee pass at billing.",
		redeemedNote:
			"Marked used after payment. A screenshot will not work again.",
		code: "SNAG-89X2",
		expiry: "Ends Sunday, 9 PM",
	},
} as const;

export const STEPS = [
	{
		step: "01",
		title: "Set your limit before sharing",
		body: "Choose how many deals you can afford, write the exact rule, and pick when the offer ends.",
	},
	{
		step: "02",
		title: "Share one link on your page or desk",
		body: "Put it in a post, a chat, or a stand by the billing desk. Buyers grab their pass with no app and no login.",
	},
	{
		step: "03",
		title: "Check once when they pay",
		body: "Confirm the pass, give the discount, and mark it used. If someone sends a screenshot to a friend, it will not work again.",
	},
] as const;

export const PILLARS = [
	{
		icon: Lock,
		title: "One screenshot cannot pay twice",
		body: "Each pass locks after its first use, so a forwarded copy cannot push your offer past your limit.",
	},
	{
		icon: QrCode,
		title: "Easy on any phone with zero signup",
		body: "Nobody wants to make a login for a small discount. Buyers open the link, read the rule, and show up ready.",
	},
	{
		icon: ReceiptText,
		title: "Clear counts when you close up",
		body: "Compare claimed passes against used ones at the end of the day, so your next offer is based on real bills.",
	},
] as const;

export const FAQS = [
	{
		q: "Do buyers need to download an app or make an account?",
		a: "No. They open your link in their phone browser, grab a pass, and show it when they pay.",
	},
	{
		q: "What happens if two buyers tap the last pass at the same time?",
		a: "The limit is checked right as they claim it, so you do not give out more passes than you planned.",
	},
	{
		q: "Can I or my team check it on a phone at the counter?",
		a: "Yes. You can look up the pass and mark it used right from a phone browser without extra gear.",
	},
	{
		q: "Can someone forward a screenshot to a friend and get the deal again?",
		a: "No. Once a pass is marked used, a second copy will not go through again.",
	},
	{
		q: "Does this work for both social page sellers and physical shops?",
		a: "Yes. You can share the same link in a post or chat, or keep a code ready for walk in buyers.",
	},
] as const;
