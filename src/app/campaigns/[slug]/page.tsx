"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertCircle, ArrowLeft, RefreshCw, Sparkles } from "lucide-react";
import { usePublicCampaign } from "@/features/campaigns/use-public-campaign";
import { LiveCampaignView } from "@/features/campaigns/live-campaign-view";
import type { ClaimVoucherResponse } from "@/features/vouchers/voucher.types";

export default function CampaignClaimPage() {
	const params = useParams<{ slug: string }>();
	const slug = params?.slug ?? "";

	const {
		campaign,
		isLoading,
		isError: isQueryError,
		refetch,
	} = usePublicCampaign(slug);

	const [claimedVoucher, setClaimedVoucher] =
		useState<ClaimVoucherResponse | null>(null);

	const isError = isQueryError || (!isLoading && !campaign);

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
						<span>Customer Pass</span>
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
								className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
							>
								<RefreshCw className="h-4 w-4" />
								<span>Retry</span>
							</button>
							<Link
								href="/"
								className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#059669] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#047857]"
							>
								Back to Home
							</Link>
						</div>
					</div>
				) : (
					campaign && (
						<LiveCampaignView
							campaign={campaign}
							claimedVoucher={claimedVoucher}
							onClaimed={setClaimedVoucher}
						/>
					)
				)}
			</main>
		</div>
	);
}
