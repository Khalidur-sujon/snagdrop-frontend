"use client";

import { Loader2 } from "lucide-react";
import { ActionButton } from "@/components/ui/action-button";
import { formatDiscountBadge } from "@/lib/formatters";
import { VoucherSearchResponse } from "../voucher.types";

interface VoucherVerificationResultProps {
	voucher: VoucherSearchResponse;
	lookupLoading?: boolean;
	redeemLoading: boolean;
	onRedeem: () => void;
}

export function VoucherVerificationResult({
	voucher,
	lookupLoading = false,
	redeemLoading,
	onRedeem,
}: VoucherVerificationResultProps) {
	const canRedeem = Boolean(voucher.canRedeem);
	const discountBadgeText = formatDiscountBadge(
		voucher.discountType,
		voucher.discountValue,
	);

	return (
		<div
			className={`mt-6 transition-opacity duration-150 ${
				lookupLoading ? "opacity-60" : "opacity-100"
			}`}
		>
			<div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/45 p-5">
				<p className="text-sm font-bold text-slate-900">
					Verification Result
				</p>

				<div className="mt-3.5 space-y-1.5 text-sm">
					<p className="text-slate-600">
						<span className="font-medium text-slate-500">
							Code:{" "}
						</span>
						<span className="font-mono font-semibold tracking-[0.08em] text-slate-900">
							{voucher.code}
						</span>
					</p>

					<p className="flex flex-wrap items-center gap-2 text-slate-600">
						<span>
							<span className="font-medium text-slate-500">
								Campaign:{" "}
							</span>
							<span className="font-medium text-slate-800">
								{voucher.campaignTitle}
							</span>
						</span>
						{discountBadgeText && (
							<span className="inline-flex items-center rounded-full bg-emerald-100/90 px-2.5 py-0.5 text-xs font-bold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
								{discountBadgeText}
							</span>
						)}
					</p>

					<p className="text-slate-600">
						<span className="font-medium text-slate-500">
							Status:{" "}
						</span>
						<span className="font-semibold text-slate-900">
							{voucher.status}
						</span>
					</p>
				</div>

				{canRedeem && (
					<div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
						<ActionButton
							type="button"
							label={redeemLoading ? "Redeeming..." : "Redeem"}
							onClick={onRedeem}
							disabled={redeemLoading}
							fullWidth={false}
							icon={
								redeemLoading ? (
									<Loader2 className="h-4 w-4 animate-spin" />
								) : undefined
							}
							className="h-11 min-w-1/3 rounded-xl px-5 text-sm font-bold"
						/>
					</div>
				)}
			</div>
		</div>
	);
}
