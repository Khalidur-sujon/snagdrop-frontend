"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, ScanLine } from "lucide-react";
import { CampaignList } from "@/features/campaigns/campaign-list";
import { CreateCampaignModal } from "@/features/campaigns/create-campaign-modal";
import { useCampaigns } from "@/features/campaigns/use-campaigns";

export default function DashboardPage() {
	const { campaigns, summary, isLoading, isError, refetch } = useCampaigns();
	const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
	const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

	async function handleCopyShareLink(slug: string) {
		const origin =
			typeof window !== "undefined" ? window.location.origin : "";
		const shareUrl = `${origin}/campaigns/${slug}`;

		try {
			await navigator.clipboard.writeText(shareUrl);
			setCopiedSlug(slug);
			setTimeout(() => setCopiedSlug(null), 2000);
		} catch {
			setCopiedSlug(null);
		}
	}

	return (
		<div className="space-y-8">
			{/* Header & Quick Actions */}
			<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
				<div>
					<p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
						Merchant Overview
					</p>
					<h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
						Voucher Campaigns
					</h1>
					<p className="mt-1 text-sm text-slate-600">
						Create shareable deal links and monitor claims and
						redemptions.
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-2.5">
					<Link
						href="/dashboard/redeem"
						className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
					>
						<ScanLine className="h-4 w-4 text-[#059669]" />
						<span>Redeem Voucher</span>
					</Link>

					<button
						type="button"
						onClick={() => setIsCreateModalOpen(true)}
						className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#059669] px-4 py-2 text-sm font-bold text-white shadow-2xs transition-colors hover:bg-[#047857]"
					>
						<Plus className="h-4 w-4" />
						<span>New Campaign</span>
					</button>
				</div>
			</div>

			{/* Summary Metrics */}
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
				<div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
					<p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
						Active Campaigns
					</p>
					<p className="mt-2 font-mono text-2xl font-extrabold text-slate-900">
						{summary.totalCampaigns}
					</p>
				</div>

				<div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
					<p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
						Total Claimed
					</p>
					<p className="mt-2 font-mono text-2xl font-extrabold text-slate-900">
						{summary.totalClaimed}
					</p>
				</div>

				<div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
					<p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
						Redeemed at Counter
					</p>
					<p className="mt-2 font-mono text-2xl font-extrabold text-[#059669]">
						{summary.totalRedeemed}
					</p>
				</div>
			</div>

			{/* Create Campaign Modal */}
			<CreateCampaignModal
				isOpen={isCreateModalOpen}
				onClose={() => setIsCreateModalOpen(false)}
			/>

			{/* Campaigns List */}
			<CampaignList
				campaigns={campaigns}
				isLoading={isLoading}
				isError={isError}
				onRetry={refetch}
				copiedSlug={copiedSlug}
				onCopyShareLink={handleCopyShareLink}
			/>
		</div>
	);
}
