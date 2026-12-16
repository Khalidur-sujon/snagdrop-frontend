"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertCircle, ArrowLeft, RefreshCw, Sparkles } from "lucide-react";
import { api } from "@/lib/api";
import type { Campaign } from "@/features/campaigns/campaign.types";
import { usePublicCampaign } from "@/features/campaigns/use-public-campaign";
import {
	WelcomeCampaignView,
	type ClaimedVoucherData,
	type WelcomeCampaignData,
} from "@/features/campaigns/welcome-campaign-view";
import {
	LiveCampaignView,
	type LiveCampaignData,
	type LiveCustomerInfo,
} from "@/features/campaigns/live-campaign-view";

const WELCOME_OFFER_DEMO: WelcomeCampaignData = {
	slug: "welcome-offer",
	merchantName: "Brew & Bean Roastery",
	location: "Banani Road 11, Dhaka",
	title: "20% OFF Any Artisanal Brew",
	description:
		"Enjoy 20% off pour-overs, cold brews, or espresso classics. Claim your one-time voucher pass and show the code at the counter before ordering.",
	discountBadge: "20% OFF",
	totalVouchers: 200,
	remainingVouchers: 58,
	expiresAt: "2026-12-24T23:59:59.000Z",
	status: "ACTIVE",
	terms: "Valid once per customer on dine-in and takeaway. Cannot be combined with other offers.",
};

function createDemoCode(slug: string): string {
	const cleanPrefix = slug
		.replace(/[^a-zA-Z]/g, "")
		.slice(0, 4)
		.toUpperCase()
		.padEnd(4, "S");
	const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
	return `${cleanPrefix}-${randomPart}`;
}

function extractVoucherCode(payload: unknown): string | null {
	if (!payload || typeof payload !== "object") return null;
	const record = payload as Record<string, unknown>;
	const nested =
		record.voucher && typeof record.voucher === "object"
			? (record.voucher as Record<string, unknown>)
			: record;

	const rawCode =
		(typeof record.code === "string" && record.code.trim()) ||
		(typeof record.voucherCode === "string" && record.voucherCode.trim()) ||
		(typeof nested.code === "string" && nested.code.trim()) ||
		(typeof nested.voucherCode === "string" && nested.voucherCode.trim()) ||
		null;

	return rawCode;
}

function mapApiCampaignToLive(
	apiCampaign: Campaign,
	fallbackSlug: string,
	fallbackDiscountLabel: string,
): LiveCampaignData {
	const rawRecord = apiCampaign as unknown as Record<string, unknown>;

	const campaignId =
		typeof rawRecord.campaignId === "string" &&
		rawRecord.campaignId.trim().length > 0
			? rawRecord.campaignId
			: typeof rawRecord.id === "string" && rawRecord.id.trim().length > 0
				? rawRecord.id
				: apiCampaign.id;

	const merchantName =
		typeof rawRecord.merchantBusinessName === "string" &&
		rawRecord.merchantBusinessName.trim().length > 0
			? rawRecord.merchantBusinessName
			: typeof rawRecord.merchantName === "string" &&
				  rawRecord.merchantName.trim().length > 0
				? rawRecord.merchantName
				: typeof rawRecord.merchant === "object" &&
					  rawRecord.merchant !== null &&
					  typeof (rawRecord.merchant as Record<string, unknown>)
							.name === "string"
					? ((rawRecord.merchant as Record<string, unknown>)
							.name as string)
					: "Featured Merchant";

	const location =
		typeof rawRecord.location === "string" &&
		rawRecord.location.trim().length > 0
			? rawRecord.location
			: typeof rawRecord.address === "string" &&
				  rawRecord.address.trim().length > 0
				? rawRecord.address
				: "Available at Participating Outlet";

	const terms =
		typeof rawRecord.terms === "string" && rawRecord.terms.trim().length > 0
			? rawRecord.terms
			: "Valid once per customer. Present the voucher code at the counter before redemption.";

	const status =
		typeof rawRecord.status === "string" ? rawRecord.status : "active";

	const canClaim =
		typeof rawRecord.canClaim === "boolean"
			? rawRecord.canClaim
			: status.toLowerCase() === "active";

	const discountBadge =
		typeof rawRecord.discountValue === "number"
			? rawRecord.discountType === "fixed"
				? `৳${rawRecord.discountValue} OFF`
				: `${rawRecord.discountValue}% OFF`
			: fallbackDiscountLabel;

	const remainingVouchers =
		typeof rawRecord.remainingVouchers === "number"
			? Math.max(0, rawRecord.remainingVouchers)
			: Math.max(
					0,
					(typeof apiCampaign.totalQuantity === "number"
						? apiCampaign.totalQuantity
						: 0) -
						(typeof apiCampaign.claimedCount === "number"
							? apiCampaign.claimedCount
							: 0),
				);

	const totalVouchers =
		typeof apiCampaign.totalQuantity === "number" &&
		apiCampaign.totalQuantity > 0
			? apiCampaign.totalQuantity
			: typeof rawRecord.totalVouchers === "number" &&
				  (rawRecord.totalVouchers as number) > 0
				? (rawRecord.totalVouchers as number)
				: remainingVouchers;

	return {
		campaignId,
		slug: apiCampaign.slug || fallbackSlug,
		merchantName,
		location,
		title: apiCampaign.title,
		description:
			apiCampaign.description ||
			"Claim your digital voucher pass and present the code at checkout.",
		discountBadge,
		totalVouchers,
		remainingVouchers,
		expiresAt: apiCampaign.expiresAt,
		status,
		canClaim,
		terms,
	};
}

function validateCustomerInfo(info: LiveCustomerInfo): string | null {
	if (info.name.trim().length < 2) {
		return "Please enter your full name.";
	}
	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailPattern.test(info.email.trim())) {
		return "Please enter a valid email address.";
	}
	const digits = info.phone.replace(/[^\d]/g, "");
	if (digits.length < 7) {
		return "Please enter a valid phone number.";
	}
	return null;
}

export default function CampaignClaimPage() {
	const params = useParams<{ slug: string }>();
	const slug = params?.slug || "welcome-offer";
	const isWelcomeDemo = slug === "welcome-offer";

	const {
		campaign: apiCampaign,
		discountLabel: hookDiscountLabel,
		isLoading: isQueryLoading,
		isError: isQueryError,
		refetch,
	} = usePublicCampaign(isWelcomeDemo ? "" : slug);

	const [demoRemainingCount, setDemoRemainingCount] = useState(
		WELCOME_OFFER_DEMO.remainingVouchers,
	);
	const [apiClaimedDelta, setApiClaimedDelta] = useState(0);

	const [customerInfo, setCustomerInfo] = useState<LiveCustomerInfo>({
		name: "",
		email: "",
		phone: "",
	});

	const [claiming, setClaiming] = useState(false);
	const [claimError, setClaimError] = useState<string | null>(null);
	const [claimedVoucher, setClaimedVoucher] =
		useState<ClaimedVoucherData | null>(null);

	const welcomeCampaign: WelcomeCampaignData = useMemo(
		() => ({
			...WELCOME_OFFER_DEMO,
			remainingVouchers: Math.max(
				0,
				Math.min(WELCOME_OFFER_DEMO.totalVouchers, demoRemainingCount),
			),
		}),
		[demoRemainingCount],
	);

	const liveCampaign: LiveCampaignData | null = useMemo(() => {
		if (isWelcomeDemo || !apiCampaign) return null;
		const mapped = mapApiCampaignToLive(
			apiCampaign,
			slug,
			hookDiscountLabel,
		);
		const updatedRemaining = Math.max(
			0,
			mapped.remainingVouchers - apiClaimedDelta,
		);
		return {
			...mapped,
			remainingVouchers: updatedRemaining,
			canClaim: mapped.canClaim && updatedRemaining > 0,
		};
	}, [isWelcomeDemo, apiCampaign, slug, hookDiscountLabel, apiClaimedDelta]);

	const isLoading = !isWelcomeDemo && isQueryLoading;
	const isError = !isWelcomeDemo && (isQueryError || !liveCampaign);

	async function handleWelcomeClaim() {
		if (claiming || claimedVoucher) return;

		setClaiming(true);
		setClaimError(null);

		try {
			await new Promise((resolve) => setTimeout(resolve, 350));
			const newVoucher: ClaimedVoucherData = {
				code: createDemoCode(welcomeCampaign.slug),
				claimedAt: new Date().toISOString(),
				expiresAt: welcomeCampaign.expiresAt,
				status: "ACTIVE",
			};
			setClaimedVoucher(newVoucher);
			setDemoRemainingCount((prev) => Math.max(0, prev - 1));
		} finally {
			setClaiming(false);
		}
	}

	async function handleLiveClaim() {
		if (!liveCampaign || claiming || claimedVoucher) return;

		const validationError = validateCustomerInfo(customerInfo);
		if (validationError) {
			setClaimError(validationError);
			return;
		}

		if (!liveCampaign.campaignId) {
			setClaimError(
				"Campaign ID is missing. Please reload and try again.",
			);
			return;
		}

		setClaiming(true);
		setClaimError(null);

		try {
			const trimmedName = customerInfo.name.trim();
			const trimmedEmail = customerInfo.email.trim();
			const trimmedPhone = customerInfo.phone.trim();

			const res = await api.post("/vouchers/claim", {
				campaignId: liveCampaign.campaignId,
				name: trimmedName,
				email: trimmedEmail,
				phone: trimmedPhone,
			});

			const payload = res.data?.data ?? res.data;
			const voucherCode =
				extractVoucherCode(payload) ?? extractVoucherCode(res.data);

			if (!voucherCode) {
				setClaimError(
					"Voucher claimed, but no voucher code was returned by the server.",
				);
				return;
			}

			const payloadRecord =
				payload && typeof payload === "object"
					? (payload as Record<string, unknown>)
					: {};

			const newVoucher: ClaimedVoucherData = {
				code: voucherCode,
				claimedAt:
					typeof payloadRecord.claimedAt === "string"
						? payloadRecord.claimedAt
						: new Date().toISOString(),
				expiresAt:
					typeof payloadRecord.expiresAt === "string"
						? payloadRecord.expiresAt
						: liveCampaign.expiresAt,
				status:
					payloadRecord.status === "REDEEMED" ? "REDEEMED" : "ACTIVE",
				customerName: trimmedName,
			};

			setClaimedVoucher(newVoucher);
			setApiClaimedDelta((prev) => prev + 1);
		} catch (err: unknown) {
			const responseObj =
				typeof err === "object" && err !== null && "response" in err
					? (
							err as {
								response?: {
									status?: number;
									data?: { message?: string | string[] };
								};
							}
						).response
					: undefined;

			const statusCode = responseObj?.status;
			const apiMessage = Array.isArray(responseObj?.data?.message)
				? responseObj.data.message[0]
				: responseObj?.data?.message;

			if (statusCode === 409) {
				setClaimError(
					apiMessage ||
						"You have already claimed a voucher or all vouchers are claimed.",
				);
			} else if (statusCode === 410 || statusCode === 400) {
				setClaimError(
					apiMessage || "Unable to claim voucher for this campaign.",
				);
			} else {
				setClaimError(
					apiMessage || "Failed to claim voucher. Please try again.",
				);
			}
		} finally {
			setClaiming(false);
		}
	}

	return (
		<div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
			{/* Top Bar */}
			<header className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
				<div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-4 sm:px-6">
					<Link
						href="/"
						className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
					>
						<ArrowLeft className="h-4 w-4" />
						<span>SnagDrop</span>
					</Link>

					<span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
						<Sparkles className="h-3.5 w-3.5 text-[#059669]" />
						<span>
							{isWelcomeDemo ? "Demo Pass" : "Customer Pass"}
						</span>
					</span>
				</div>
			</header>

			{/* Main Content */}
			<main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12">
				{isLoading ? (
					<div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
						<div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
						<div className="mt-4 h-8 w-3/4 animate-pulse rounded bg-slate-200" />
						<div className="mt-3 h-4 w-full animate-pulse rounded bg-slate-100" />
						<div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-slate-100" />
						<div className="mt-8 h-12 w-full animate-pulse rounded-xl bg-slate-200" />
					</div>
				) : isError ? (
					<div className="rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">
						<AlertCircle className="mx-auto h-10 w-10 text-red-500" />
						<h1 className="mt-4 text-xl font-bold text-slate-900">
							Campaign Not Available
						</h1>
						<p className="mt-2 text-sm text-slate-600">
							This voucher link may be invalid or no longer
							active.
						</p>
						<div className="mt-6 flex flex-wrap items-center justify-center gap-3">
							<button
								type="button"
								onClick={() => refetch()}
								className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
							>
								<RefreshCw className="h-4 w-4" />
								<span>Retry</span>
							</button>
							<Link
								href="/"
								className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#059669] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#047857]"
							>
								Back to Home
							</Link>
						</div>
					</div>
				) : isWelcomeDemo ? (
					<WelcomeCampaignView
						campaign={welcomeCampaign}
						claimedVoucher={claimedVoucher}
						claiming={claiming}
						claimError={claimError}
						onClaim={handleWelcomeClaim}
					/>
				) : (
					liveCampaign && (
						<LiveCampaignView
							campaign={liveCampaign}
							customerInfo={customerInfo}
							onCustomerInfoChange={setCustomerInfo}
							claimedVoucher={claimedVoucher}
							claiming={claiming}
							claimError={claimError}
							onClearClaimError={() => setClaimError(null)}
							onClaim={handleLiveClaim}
						/>
					)
				)}
			</main>
		</div>
	);
}
