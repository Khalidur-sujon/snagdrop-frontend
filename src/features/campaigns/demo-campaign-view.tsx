"use client";

import { useState } from "react";
import {
	Check,
	CheckCircle2,
	Clock,
	Copy,
	ShieldCheck,
	Ticket,
} from "lucide-react";
import { ClaimedVoucherData } from "../vouchers/voucher.types";
import { ActionButton } from "@/components/ui/action-button";
import { CampaignCardSummarySection } from "./campaign-card-summary-section.tsx";

export interface DemoCampaignData {
	campaignId: string;
	merchantBusinessName: string;
	title: string;
	description: string;
	discountValue: number;
	discountType?: "percentage" | "fixed";
	expiresAt: string;
	remainingVouchers: number;
	status: string;
	canClaim: boolean;
	location?: string;
	totalVouchers?: number;
	terms?: string;
}

interface DemoCampaignViewProps {
	campaign: DemoCampaignData;
	claimedVoucher: ClaimedVoucherData | null;
	onClaim: () => Promise<void> | void;
}

export function DemoCampaignView({
	campaign,
	claimedVoucher,
	onClaim,
}: DemoCampaignViewProps) {
	const [copied, setCopied] = useState(false);

	const discountBadge =
		campaign.discountType === "fixed"
			? `৳${campaign.discountValue} OFF`
			: `${campaign.discountValue}% OFF`;

	const hasRemainingNumber =
		typeof campaign.remainingVouchers === "number" &&
		Number.isFinite(campaign.remainingVouchers);

	const remaining = hasRemainingNumber
		? Math.max(0, campaign.remainingVouchers)
		: 0;

	const availabilityText =
		remaining === 0 ? "0 vouchers left" : `${remaining} vouchers left`;

	const formattedExpiry = campaign.expiresAt
		? new Date(campaign.expiresAt).toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric",
			})
		: "Soon";

	async function handleCopyCode() {
		if (!claimedVoucher?.code) return;
		try {
			await navigator.clipboard.writeText(claimedVoucher.code);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			setCopied(false);
		}
	}

	return (
		<div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
			{/* Merchant & Status Header */}
			<CampaignCardSummarySection
				merchantName={campaign.merchantBusinessName}
				discountBadge={discountBadge}
				title={campaign.title}
				description={campaign.description}
				availabilityText={availabilityText}
				formattedExpiry={formattedExpiry}
				isClaimed={Boolean(claimedVoucher)}
			/>

			{/* Claim Button & Smoothly Revealed Voucher Box (Zero empty space before claim) */}
			<div>
				{!claimedVoucher && (
					<ActionButton
						type="button"
						label="Claim Free Voucher"
						icon={<Ticket className="h-5 w-5" />}
						iconPosition="left"
						onClick={onClaim}
						disabled={!campaign.canClaim || remaining === 0}
						fullWidth
					/>
				)}

				<div
					className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
						claimedVoucher
							? "grid-rows-[1fr] opacity-100"
							: "pointer-events-none grid-rows-[0fr] opacity-0"
					}`}
				>
					<div className="overflow-hidden">
						<div className="rounded-2xl border-2 border-dashed border-emerald-500/60 bg-emerald-50/50 p-5 text-center">
							<p className="text-xs font-medium text-[#047857]">
								Show this code when you pay to get your discount
							</p>

							<div className="mt-3 flex flex-wrap items-center justify-center gap-3">
								<span className="font-mono text-2xl font-extrabold tracking-[0.18em] text-slate-900 sm:text-3xl">
									{claimedVoucher?.code ?? "DEMO-DORJ-2026"}
								</span>

								<button
									type="button"
									onClick={handleCopyCode}
									disabled={!claimedVoucher}
									className="inline-flex h-8 items-center gap-1 rounded-lg border border-emerald-200/90 bg-white/95 px-2.5 text-[11px] font-medium text-slate-700 shadow-2xs transition-all hover:border-emerald-300 hover:bg-emerald-50/70 active:scale-[0.97] hover:cursor-pointer"
								>
									{copied ? (
										<>
											<Check className="h-3.5 w-3.5 text-[#059669]" />
											<span className="font-semibold text-[#047857]">
												Copied
											</span>
										</>
									) : (
										<>
											<Copy className="h-3.5 w-3.5 text-slate-500" />
											<span>Copy</span>
										</>
									)}
								</button>
							</div>

							<p className="mt-3 text-xs text-slate-600">
								One-time code. It gets applied and marked used
								when you redeem it.
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Trust & Terms Footer */}
			<div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
				<div className="flex items-start gap-2">
					<ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
					<p className="leading-relaxed">
						1 per customer · Single use only · Cannot be combined
						with other offers · While supplies last
					</p>
				</div>
			</div>
		</div>
	);
}
