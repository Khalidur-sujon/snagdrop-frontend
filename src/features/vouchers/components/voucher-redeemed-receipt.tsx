"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { ActionButton } from "@/components/ui/action-button";

export interface RedeemedReceipt {
	code: string;
	campaignTitle: string;
	discountText: string | null;
	redeemedAtLabel: string;
}

interface VoucherRedeemedReceiptProps {
	receipt: RedeemedReceipt;
	onReset: () => void;
}

export function VoucherRedeemedReceipt({
	receipt,
	onReset,
}: VoucherRedeemedReceiptProps) {
	return (
		<div className="mt-6 rounded-2xl border border-dashed border-emerald-400/90 bg-linear-to-r from-emerald-50/70 via-white to-emerald-50/50 p-6">
			<div className="flex flex-col items-center text-center">
				<div className="inline-flex items-center gap-2 rounded-full bg-[#059669] px-3.5 py-1 text-xs font-extrabold tracking-wide text-white shadow-xs">
					<CheckCircle2 className="h-3.5 w-3.5" />
					<span>Redeemed</span>
				</div>

				<p className="mt-3 font-mono text-2xl font-extrabold tracking-[0.2em] text-slate-900">
					{receipt.code}
				</p>

				<p className="mt-1 text-xs font-medium text-slate-500">
					{receipt.campaignTitle}
					{receipt.discountText ? ` · ${receipt.discountText}` : ""}
				</p>

				<ActionButton
					type="button"
					label="Verify Another Code"
					onClick={onReset}
					size="sm"
					fullWidth={false}
					className="mt-5 rounded-xl bg-slate-900 uppercase tracking-wider text-white hover:bg-[#047857]"
				/>
			</div>
		</div>
	);
}
