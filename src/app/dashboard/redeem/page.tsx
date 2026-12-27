"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { VoucherVerificationResult } from "@/features/vouchers/components/voucher-verification-result";
import { VoucherRedeemedReceipt } from "@/features/vouchers/components/voucher-redeemed-receipt";
import { VoucherSearchForm } from "@/features/vouchers/components/voucher-search-form";
import { useVoucherRedemption } from "@/features/vouchers/use-voucher-redemption";

export default function RedeemVoucherPage() {
	const {
		resetKey,
		voucher,
		receipt,
		feedbackMessage,
		lookupLoading,
		redeemLoading,
		handleLookupSubmit,
		handleConfirmRedeem,
		handleReset,
	} = useVoucherRedemption();

	return (
		<div className="mx-auto max-w-4xl space-y-5">
			{/* Top Navigation & Page Title */}
			<div>
				<Link
					href="/dashboard"
					className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-slate-900"
				>
					<ArrowLeft className="h-3.5 w-3.5" />
					<span>Back to Campaigns</span>
				</Link>

				<div className="mt-2 flex flex-wrap items-center justify-between gap-2">
					<h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
						Voucher Verification
					</h1>
					{(voucher || receipt) && (
						<button
							type="button"
							onClick={handleReset}
							className="text-xs font-semibold text-slate-500 transition-colors hover:cursor-pointer hover:text-slate-900"
						>
							Clear / Next Code
						</button>
					)}
				</div>
			</div>

			{/* Main Quick-Verify Card */}
			<div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
				<div className="flex items-center justify-between border-b border-slate-200/80 bg-[#F8FAFC] px-6 py-3">
					<span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
						Quick-Verify Voucher
					</span>
				</div>

				<div className="p-6">
					<VoucherSearchForm
						key={resetKey}
						onSubmit={handleLookupSubmit}
						loading={lookupLoading}
					/>

					{/* Standalone Error / Warning Banner */}
					{feedbackMessage && !receipt && (
						<div
							className={`mt-5 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${
								feedbackMessage.type === "success"
									? "border-emerald-200 bg-emerald-50 text-[#047857]"
									: feedbackMessage.type === "warning"
										? "border-amber-200 bg-amber-50 text-amber-800"
										: "border-red-200 bg-red-50 text-red-700"
							}`}
						>
							<div className="flex items-center gap-2.5">
								<AlertCircle className="h-4 w-4 shrink-0" />
								<span>{feedbackMessage.text}</span>
							</div>

							{feedbackMessage.onRetry && (
								<button
									type="button"
									onClick={feedbackMessage.onRetry}
									className="shrink-0 rounded-lg border border-current/25 px-2.5 py-1 text-[11px] font-bold transition-colors hover:cursor-pointer hover:bg-black/5"
								>
									Retry
								</button>
							)}
						</div>
					)}

					{voucher && !receipt && (
						<VoucherVerificationResult
							voucher={voucher}
							lookupLoading={lookupLoading}
							redeemLoading={redeemLoading}
							onRedeem={handleConfirmRedeem}
						/>
					)}

					{receipt && (
						<VoucherRedeemedReceipt
							receipt={receipt}
							onReset={handleReset}
						/>
					)}
				</div>
			</div>
		</div>
	);
}
