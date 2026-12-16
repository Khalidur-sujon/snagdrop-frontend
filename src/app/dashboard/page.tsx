"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
	Check,
	Clock,
	Copy,
	ExternalLink,
	Plus,
	ScanLine,
	Ticket,
} from "lucide-react";
import { api } from "@/lib/api";
import { CreateCampaignModal } from "@/features/campaigns/create-campaign-modal";

interface CampaignItem {
	id: string;
	slug: string;
	title: string;
	discountBadge: string;
	totalVouchers: number;
	claimedVouchers: number;
	redeemedVouchers: number;
	expiresAt: string;
	status: "ACTIVE" | "EXPIRED" | "SOLD_OUT";
}

const INITIAL_CAMPAIGNS: CampaignItem[] = [
	{
		id: "cmp_1",
		slug: "welcome-offer",
		title: "20% OFF Any Artisanal Brew",
		discountBadge: "20% OFF",
		totalVouchers: 200,
		claimedVouchers: 142,
		redeemedVouchers: 89,
		expiresAt: "2026-12-31T23:59:59.000Z",
		status: "ACTIVE",
	},
	{
		id: "cmp_2",
		slug: "flash-lunch",
		title: "Complimentary Garlic Bread & Drink",
		discountBadge: "FREE COMBO",
		totalVouchers: 100,
		claimedVouchers: 96,
		redeemedVouchers: 74,
		expiresAt: "2026-12-25T18:00:00.000Z",
		status: "ACTIVE",
	},
];

export default function DashboardPage() {
	const [campaigns, setCampaigns] =
		useState<CampaignItem[]>(INITIAL_CAMPAIGNS);
	const [loading, setLoading] = useState(true);
	const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
	const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

	useEffect(() => {
		let active = true;

		async function fetchCampaigns() {
			try {
				const res = await api.get("/campaigns");
				const list = res.data?.data ?? res.data;
				if (active && Array.isArray(list) && list.length > 0) {
					setCampaigns(list);
				}
			} catch {
				// Keep initial campaigns when backend endpoint is not yet connected
			} finally {
				if (active) setLoading(false);
			}
		}

		fetchCampaigns();
		return () => {
			active = false;
		};
	}, []);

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

	const totalClaimed = campaigns.reduce(
		(sum, item) => sum + item.claimedVouchers,
		0,
	);
	const totalRedeemed = campaigns.reduce(
		(sum, item) => sum + item.redeemedVouchers,
		0,
	);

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
						{campaigns.length}
					</p>
				</div>

				<div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
					<p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
						Total Claimed
					</p>
					<p className="mt-2 font-mono text-2xl font-extrabold text-slate-900">
						{totalClaimed}
					</p>
				</div>

				<div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
					<p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
						Redeemed at Counter
					</p>
					<p className="mt-2 font-mono text-2xl font-extrabold text-[#059669]">
						{totalRedeemed}
					</p>
				</div>
			</div>

			{/* Create Campaign Modal */}
			<CreateCampaignModal
				isOpen={isCreateModalOpen}
				onClose={() => setIsCreateModalOpen(false)}
			/>

			{/* Campaigns List */}
			{loading ? (
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					{[1, 2].map((n) => (
						<div
							key={n}
							className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
						/>
					))}
				</div>
			) : campaigns.length === 0 ? (
				<div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
					<Ticket className="mx-auto h-10 w-10 text-slate-400" />
					<h2 className="mt-3 text-lg font-bold text-slate-900">
						No campaigns yet
					</h2>
					<p className="mt-1 text-sm text-slate-500">
						Create your first deal link to start issuing digital
						vouchers.
					</p>
				</div>
			) : (
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					{campaigns.map((camp) => {
						const formattedDate = new Date(
							camp.expiresAt,
						).toLocaleDateString("en-US", {
							month: "short",
							day: "numeric",
							year: "numeric",
						});
						const isCopied = copiedSlug === camp.slug;

						return (
							<div
								key={camp.id}
								className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-colors hover:border-slate-300"
							>
								<div>
									<div className="flex items-start justify-between gap-3">
										<span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
											{camp.discountBadge}
										</span>
										<span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
											<Clock className="h-3.5 w-3.5 text-slate-400" />
											<span>Ends {formattedDate}</span>
										</span>
									</div>

									<h2 className="mt-3 text-lg font-bold text-slate-900">
										{camp.title}
									</h2>
									<p className="mt-1 font-mono text-xs text-slate-500">
										/campaigns/{camp.slug}
									</p>
								</div>

								<div className="mt-5 border-t border-slate-100 pt-4">
									<div className="mb-4 flex items-center justify-between text-xs font-medium text-slate-600">
										<span>
											Claimed:{" "}
											<strong className="font-mono text-slate-900">
												{camp.claimedVouchers}/
												{camp.totalVouchers}
											</strong>
										</span>
										<span>
											Redeemed:{" "}
											<strong className="font-mono text-[#059669]">
												{camp.redeemedVouchers}
											</strong>
										</span>
									</div>

									<div className="flex items-center gap-2">
										<button
											type="button"
											onClick={() =>
												handleCopyShareLink(camp.slug)
											}
											className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
										>
											{isCopied ? (
												<>
													<Check className="h-3.5 w-3.5 text-[#059669]" />
													<span className="text-[#047857]">
														Link Copied
													</span>
												</>
											) : (
												<>
													<Copy className="h-3.5 w-3.5 text-slate-500" />
													<span>Copy Share Link</span>
												</>
											)}
										</button>

										<Link
											href={`/campaigns/${camp.slug}`}
											target="_blank"
											className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
										>
											<span>Preview</span>
											<ExternalLink className="h-3.5 w-3.5" />
										</Link>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			)}
		</div>
	);
}
