"use client";

import { useState } from "react";
import { CheckCircle2, Eye } from "lucide-react";
import {
	DemoCampaignView,
	type DemoCampaignData,
} from "@/features/campaigns/demo-campaign-view";
import { ClaimedVoucherData } from "@/features/vouchers/voucher.types";
import { Navbar, NavbarActions, NavbarBrand } from "@/components/ui/navbar";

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
			<Navbar className="bg-white/90">
				<NavbarBrand />
				<NavbarActions>
					{claimedVoucher ? (
						<span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50/90 px-2.5 py-1 text-xs font-medium text-[#047857] transition-colors duration-200">
							<CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
							<span>Sample pass claimed</span>
						</span>
					) : (
						<span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100/80 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors duration-200">
							<Eye className="h-3.5 w-3.5 text-slate-400" />
							<span>Customer view</span>
						</span>
					)}
				</NavbarActions>
			</Navbar>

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
