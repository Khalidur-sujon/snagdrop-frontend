"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import {
	DemoCampaignView,
	type DemoCampaignData,
} from "@/features/campaigns/demo-campaign-view";
import { ClaimedVoucherData } from "@/features/vouchers/voucher.types";

const DEMO_CAMPAIGN: DemoCampaignData = {
	campaignId: "7f4c91b2-3a8e-4d61-9c25-8b1e4f7023a9",
	merchantBusinessName: "Aarong",
	title: "Aarong 15% Off on Handloom Cotton & Linen Shirts",
	description:
		"Get 15% off on regular-priced handloom cotton and linen shirts across participating showrooms and online checkout. Valid once per customer and cannot be combined with other ongoing promotions.",
	discountType: "percentage",
	discountValue: 15,
	expiresAt: "2027-01-05T17:59:59.000Z",
	remainingVouchers: 164,
	status: "active",
	canClaim: true,
};

const DEMO_VOUCHER_CODE = "DXY-PI-QRT";

export default function DemoCampaignPage() {
	const [remainingCount, setRemainingCount] = useState(
		DEMO_CAMPAIGN.remainingVouchers,
	);
	const [claimedVoucher, setClaimedVoucher] =
		useState<ClaimedVoucherData | null>(null);

	const clampedRemaining = Math.max(0, remainingCount);
	const demoCampaign: DemoCampaignData = {
		...DEMO_CAMPAIGN,
		remainingVouchers: clampedRemaining,
	};

	function handleDemoClaim() {
		if (claimedVoucher || !demoCampaign.canClaim) return;

		setClaimedVoucher({
			code: DEMO_VOUCHER_CODE,
			claimedAt: new Date().toISOString(),
			expiresAt: demoCampaign.expiresAt,
			status: "ACTIVE",
		});
		setRemainingCount((prev) => Math.max(0, prev - 1));
	}

	return (
		<div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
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
						<span>Demo Pass</span>
					</span>
				</div>
			</header>

			<main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12">
				<DemoCampaignView
					campaign={demoCampaign}
					claimedVoucher={claimedVoucher}
					onClaim={handleDemoClaim}
				/>
			</main>
		</div>
	);
}
