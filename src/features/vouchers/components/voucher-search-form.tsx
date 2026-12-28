"use client";

import React, { useState } from "react";
import { Loader2, Search } from "lucide-react";
import { ActionButton } from "@/components/ui/action-button";

interface VoucherSearchFormProps {
	onSubmit: (code: string) => void;
	loading: boolean;
}

function normalizeCode(raw: string): string {
	return raw
		.toUpperCase()
		.replace(/[^A-Z0-9-]/g, "")
		.trim();
}

export function VoucherSearchForm({
	onSubmit,
	loading,
}: VoucherSearchFormProps) {
	const [codeInput, setCodeInput] = useState("");

	function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();
		if (loading) return;

		const cleaned = normalizeCode(codeInput);
		setCodeInput(cleaned);
		onSubmit(cleaned);
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-3">
			<label
				htmlFor="voucherCode"
				className="block text-sm font-semibold text-slate-800"
			>
				Enter Voucher Code
			</label>

			<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
				<div className="relative flex-1">
					<Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
					<input
						id="voucherCode"
						type="text"
						value={codeInput}
						onChange={(e) =>
							setCodeInput(
								e.target.value
									.toUpperCase()
									.replace(/[^A-Z0-9-]/g, ""),
							)
						}
						placeholder="SNAG-89X2"
						autoComplete="off"
						spellCheck={false}
						className="h-11 w-full rounded-xl border border-slate-300 bg-white pr-4 pl-10 font-mono text-sm font-bold tracking-[0.14em] text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
					/>
				</div>

				<ActionButton
					type="submit"
					size="sm"
					label={loading ? "Searching" : "Search"}
					disabled={loading}
					fullWidth={false}
					icon={
						loading ? (
							<Loader2 className="h-4 w-4 animate-spin" />
						) : (
							<Search className="h-4 w-4" />
						)
					}
					className="h-11 shrink-0 rounded-xl px-6 text-xs uppercase tracking-wider sm:h-11 sm:w-32 sm:px-6 sm:text-xs"
				/>
			</div>
		</form>
	);
}
