"use client";

import React, { useState } from "react";
import {
	Check,
	CheckCircle2,
	Clock,
	Copy,
	ShieldCheck,
	Ticket,
} from "lucide-react";
import type { ClaimVoucherResponse } from "../vouchers/voucher.types";
import { ClaimCustomerForm } from "../vouchers/claim-customer-form";
import type { LiveCampaignData } from "./campaign.types";
import {
	formatCampaignExpiry,
	formatDiscountBadge,
	formatVoucherAvailability,
} from "@/lib/formatters";

interface LiveCampaignViewProps {
	campaign: LiveCampaignData;
	claimedVoucher: ClaimVoucherResponse | null;
	onClaimed: (voucher: ClaimVoucherResponse) => void;
}

export function LiveCampaignView({
	campaign,
	claimedVoucher,
	onClaimed,
}: LiveCampaignViewProps) {
	const [copied, setCopied] = useState(false);

	const normalizedStatus = campaign.status?.toUpperCase() || "ACTIVE";
	const isNotActive = normalizedStatus !== "ACTIVE";
	const isDisabled = isNotActive || !campaign.canClaim;

	const discountBadge = formatDiscountBadge(
		campaign.discountType,
		campaign.discountValue,
	);
	const availabilityText = formatVoucherAvailability(
		campaign.remainingVouchers,
	);
	const formattedExpiry = formatCampaignExpiry(campaign.expiresAt);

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
		<div className="min-w-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
			{/* Merchant & Status Header */}
			<div className="flex flex-wrap items-start justify-between gap-3">
				<div className="min-w-0 flex-1">
					<p className="wrap-break-words text-xs font-bold uppercase tracking-wider text-[#059669]">
						{campaign.merchantBusinessName}
					</p>
				</div>

				{claimedVoucher ? (
					<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
						<CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
						Claimed
					</span>
				) : isNotActive ? (
					<span className="inline-flex shrink-0 items-center rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 ring-1 ring-inset ring-red-600/20">
						{normalizedStatus}
					</span>
				) : (
					<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
						<span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
						{discountBadge}
					</span>
				)}
			</div>

			{/* Offer Title & Description */}
			<h1
				title={campaign.title}
				className="mt-5 wrap-break-words [wrap:anywhere] text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl"
			>
				{campaign.title}
			</h1>
			<p className="mt-3 wrap-break-words [wrap:anywhere] text-sm leading-relaxed text-slate-600 sm:text-base">
				{campaign.description}
			</p>

			{/* Availability & Expiry Strip */}
			<div className="mt-6 flex flex-row items-stretch justify-between gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
				<div className="min-w-0 flex-1">
					<p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
						Availability
					</p>
					<p className="mt-1.5 truncate text-sm font-bold leading-5 text-slate-900 tabular-nums sm:text-base sm:leading-6">
						{availabilityText}
					</p>
				</div>

				<div className="w-px self-stretch border-l border-dashed border-slate-300" />

				<div className="min-w-0 flex-1">
					<p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
						Valid Until
					</p>
					<div className="mt-1.5 flex items-center gap-1.5 text-sm font-bold leading-5 text-slate-900 sm:text-base sm:leading-6">
						<Clock className="h-4 w-4 shrink-0 text-slate-400" />
						<span className="truncate">{formattedExpiry}</span>
					</div>
				</div>
			</div>

			{/* Perforated Ticket Divider */}
			<div className="relative my-6 flex items-center">
				<div className="h-px flex-1 border-t border-dashed border-slate-300" />
				<span className="mx-3 inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
					<Ticket className="h-3.5 w-3.5 text-[#059669]" />
					{claimedVoucher
						? "Your Voucher Code"
						: "Enter Details to Claim"}
				</span>
				<div className="h-px flex-1 border-t border-dashed border-slate-300" />
			</div>

			{/* Claimed Ticket vs Customer Details Form */}
			{/* Claim Form & Smoothly Revealed Voucher Box */}
			<div className="space-y-4">
				{!claimedVoucher && (
					<ClaimCustomerForm
						campaignId={campaign.campaignId}
						disabled={isDisabled}
						canClaim={Boolean(campaign.canClaim)}
						onClaimed={onClaimed}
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
								Show this code at the counter
							</p>

							<div className="mt-3 flex flex-wrap items-center justify-center gap-3">
								<span className="font-mono text-2xl font-extrabold tracking-[0.18em] text-slate-900 sm:text-3xl">
									{claimedVoucher?.code ?? ""}
								</span>

								<button
									type="button"
									onClick={handleCopyCode}
									disabled={!claimedVoucher}
									className="inline-flex h-8 items-center gap-1 rounded-lg border border-emerald-200/90 bg-white/95 px-2.5 text-[11px] font-medium text-slate-700 shadow-2xs transition-all hover:cursor-pointer hover:border-emerald-300 hover:bg-emerald-50/70 active:scale-[0.97]"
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
								Single-use digital voucher. Merchant staff will
								mark it redeemed at checkout.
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
						1 per customer · Single-use only · Cannot be combined
						with other offers · While supplies last
					</p>
				</div>
			</div>
		</div>
	);
}
