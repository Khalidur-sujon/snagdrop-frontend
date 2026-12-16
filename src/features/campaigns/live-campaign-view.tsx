"use client";

import React, { useState } from "react";
import {
	AlertCircle,
	Check,
	CheckCircle2,
	Clock,
	Copy,
	MapPin,
	ShieldCheck,
	Ticket,
} from "lucide-react";
import type { ClaimedVoucherData } from "./welcome-campaign-view";

export interface LiveCustomerInfo {
	name: string;
	email: string;
	phone: string;
}

export interface LiveCampaignData {
	campaignId?: string;
	slug: string;
	merchantName: string;
	location: string;
	title: string;
	description: string;
	discountBadge: string;
	totalVouchers?: number;
	remainingVouchers: number;
	expiresAt: string;
	status: string;
	canClaim: boolean;
	terms: string;
}

interface LiveCampaignViewProps {
	campaign: LiveCampaignData;
	customerInfo: LiveCustomerInfo;
	onCustomerInfoChange: (next: LiveCustomerInfo) => void;
	claimedVoucher: ClaimedVoucherData | null;
	claiming: boolean;
	claimError: string | null;
	onClearClaimError: () => void;
	onClaim: () => Promise<void> | void;
}

export function LiveCampaignView({
	campaign,
	customerInfo,
	onCustomerInfoChange,
	claimedVoucher,
	claiming,
	claimError,
	onClearClaimError,
	onClaim,
}: LiveCampaignViewProps) {
	const [copied, setCopied] = useState(false);

	const remaining = Math.max(0, campaign.remainingVouchers ?? 0);
	const normalizedStatus = campaign.status?.toUpperCase() || "ACTIVE";
	const isSoldOut = normalizedStatus === "SOLD_OUT" || remaining === 0;
	const isExpired = normalizedStatus === "EXPIRED";
	const isLowStock = !isSoldOut && remaining > 0 && remaining <= 10;
	const isDisabled = claiming || isSoldOut || isExpired || !campaign.canClaim;

	const availabilityLabel =
		typeof campaign.totalVouchers === "number" && campaign.totalVouchers > 0
			? `${remaining} of ${campaign.totalVouchers} left`
			: `${remaining} left`;

	const formattedExpiry = campaign.expiresAt
		? new Date(campaign.expiresAt).toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric",
			})
		: "Soon";

	async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (isDisabled) return;
		await onClaim();
	}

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
					<p className="break-words text-xs font-bold uppercase tracking-wider text-[#059669]">
						{campaign.merchantName}
					</p>
					<div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
						<MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
						<span className="break-words">{campaign.location}</span>
					</div>
				</div>

				{claimedVoucher ? (
					<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
						<CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
						Claimed
					</span>
				) : isExpired ? (
					<span className="inline-flex shrink-0 items-center rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 ring-1 ring-inset ring-red-600/20">
						Expired
					</span>
				) : isSoldOut ? (
					<span className="inline-flex shrink-0 items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-600/20">
						Fully Claimed
					</span>
				) : (
					<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
						<span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
						{campaign.discountBadge}
					</span>
				)}
			</div>

			{/* Offer Title & Description */}
			<h1
				title={campaign.title}
				className="mt-5 break-words [overflow-wrap:anywhere] text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl"
			>
				{campaign.title}
			</h1>
			<p className="mt-3 break-words [overflow-wrap:anywhere] text-sm leading-relaxed text-slate-600 sm:text-base">
				{campaign.description}
			</p>

			{/* Availability & Expiry Strip */}
			<div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
				<div className="min-w-0">
					<p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
						Remaining Vouchers
					</p>
					<p
						className={`mt-1 break-words text-sm font-bold ${
							isSoldOut
								? "text-red-600"
								: isLowStock
									? "text-amber-600"
									: "text-slate-900"
						}`}
					>
						{isSoldOut ? "0 vouchers left" : availabilityLabel}
					</p>
				</div>

				<div className="min-w-0">
					<p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
						Valid Until
					</p>
					<p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
						<Clock className="h-4 w-4 shrink-0 text-slate-400" />
						<span>{formattedExpiry}</span>
					</p>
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
			{claimedVoucher ? (
				<div className="rounded-2xl border-2 border-dashed border-emerald-500/60 bg-emerald-50/50 p-5 text-center">
					<p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
						Show this code at the counter
					</p>

					<div className="mt-3 flex flex-wrap items-center justify-center gap-3">
						<span className="break-all font-mono text-2xl font-extrabold tracking-[0.18em] text-slate-900 sm:text-3xl">
							{claimedVoucher.code}
						</span>

						<button
							type="button"
							onClick={handleCopyCode}
							className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-emerald-50 active:scale-[0.98]"
						>
							{copied ? (
								<>
									<Check className="h-4 w-4 text-[#059669]" />
									<span className="text-[#047857]">
										Copied
									</span>
								</>
							) : (
								<>
									<Copy className="h-4 w-4 text-slate-600" />
									<span>Copy</span>
								</>
							)}
						</button>
					</div>

					{claimedVoucher.customerName && (
						<p className="mt-2.5 break-words text-xs font-medium text-emerald-900/80">
							Issued for{" "}
							<strong>{claimedVoucher.customerName}</strong>
						</p>
					)}

					<p className="mt-2 text-xs text-slate-600">
						Single-use digital voucher. Merchant staff will mark it
						redeemed at checkout.
					</p>
				</div>
			) : (
				<form onSubmit={handleFormSubmit} noValidate>
					{claimError && (
						<div className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
							<AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
							<span className="break-words">{claimError}</span>
						</div>
					)}

					<div className="mb-4 space-y-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
						<div>
							<label
								htmlFor="live-customer-name"
								className="block text-xs font-semibold text-slate-700"
							>
								Full Name
							</label>
							<input
								id="live-customer-name"
								name="name"
								type="text"
								autoComplete="name"
								required
								disabled={isDisabled}
								value={customerInfo.name}
								onChange={(e) => {
									if (claimError) onClearClaimError();
									onCustomerInfoChange({
										...customerInfo,
										name: e.target.value,
									});
								}}
								placeholder="Your full name"
								className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20 disabled:bg-slate-100"
							/>
						</div>

						<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
							<div>
								<label
									htmlFor="live-customer-email"
									className="block text-xs font-semibold text-slate-700"
								>
									Email Address
								</label>
								<input
									id="live-customer-email"
									name="email"
									type="email"
									autoComplete="email"
									required
									disabled={isDisabled}
									value={customerInfo.email}
									onChange={(e) => {
										if (claimError) onClearClaimError();
										onCustomerInfoChange({
											...customerInfo,
											email: e.target.value,
										});
									}}
									placeholder="you@example.com"
									className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20 disabled:bg-slate-100"
								/>
							</div>

							<div>
								<label
									htmlFor="live-customer-phone"
									className="block text-xs font-semibold text-slate-700"
								>
									Phone Number
								</label>
								<input
									id="live-customer-phone"
									name="phone"
									type="tel"
									autoComplete="tel"
									required
									disabled={isDisabled}
									value={customerInfo.phone}
									onChange={(e) => {
										if (claimError) onClearClaimError();
										onCustomerInfoChange({
											...customerInfo,
											phone: e.target.value,
										});
									}}
									placeholder="+880 1XXX-XXXXXX"
									className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20 disabled:bg-slate-100"
								/>
							</div>
						</div>
					</div>

					<button
						type="submit"
						disabled={isDisabled}
						className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#059669] px-6 py-3.5 text-base font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#047857] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
					>
						{claiming ? (
							<>
								<span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
								<span>Generating Voucher...</span>
							</>
						) : isExpired ? (
							<span>Offer Expired</span>
						) : isSoldOut ? (
							<span>No Vouchers Left</span>
						) : !campaign.canClaim ? (
							<span>Unavailable to Claim</span>
						) : (
							<>
								<Ticket className="h-5 w-5" />
								<span>Claim Free Voucher</span>
							</>
						)}
					</button>
				</form>
			)}

			{/* Trust & Terms Footer */}
			<div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
				<div className="flex items-start gap-2">
					<ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
					<p className="break-words [overflow-wrap:anywhere] leading-relaxed">
						{campaign.terms}
					</p>
				</div>
			</div>
		</div>
	);
}
