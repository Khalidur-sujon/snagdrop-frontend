"use client";

import React from "react";
import Link from "next/link";
import {
	AlertCircle,
	Check,
	Clock,
	Copy,
	ExternalLink,
	RefreshCw,
	Ticket,
} from "lucide-react";
import type { Campaign } from "./campaign.types";

interface CampaignListProps {
	campaigns: Campaign[];
	isLoading: boolean;
	isError: boolean;
	onRetry: () => void;
	copiedSlug: string | null;
	onCopyShareLink: (slug: string) => void;
}

function formatExpiryDate(dateString: string): string {
	const parsed = new Date(dateString);
	if (Number.isNaN(parsed.getTime())) return dateString;

	return parsed.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

function formatDiscountLabel(
	discountType: Campaign["discountType"],
	discountValue: number,
): string {
	return discountType === "percentage"
		? `${discountValue}% OFF`
		: `৳${discountValue} OFF`;
}

export function CampaignList({
	campaigns,
	isLoading,
	isError,
	onRetry,
	copiedSlug,
	onCopyShareLink,
}: CampaignListProps) {
	if (isLoading) {
		return (
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				{[1, 2].map((n) => (
					<div
						key={n}
						className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
					/>
				))}
			</div>
		);
	}

	if (isError) {
		return (
			<div className="rounded-3xl border border-rose-200 bg-rose-50/70 p-10 text-center">
				<AlertCircle className="mx-auto h-9 w-9 text-rose-500" />
				<h2 className="mt-3 text-base font-bold text-slate-900">
					Failed to load campaigns
				</h2>
				<p className="mt-1 text-xs text-slate-600">
					Please check your connection and try again.
				</p>
				<button
					type="button"
					onClick={onRetry}
					className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
				>
					<RefreshCw className="h-3.5 w-3.5" />
					<span>Retry</span>
				</button>
			</div>
		);
	}

	if (campaigns.length === 0) {
		return (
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
		);
	}

	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
			{campaigns.map((camp) => {
				const formattedDate = formatExpiryDate(camp.expiresAt);
				const isCopied = copiedSlug === camp.slug;
				const discountLabel = formatDiscountLabel(
					camp.discountType,
					camp.discountValue,
				);
				const publicPath = `/campaigns/${camp.slug}`;

				return (
					<div
						key={camp.id}
						className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-colors hover:border-slate-300"
					>
						<div className="min-w-0">
							<div className="flex flex-wrap items-center justify-between gap-2">
								<span className="inline-flex shrink-0 items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
									{discountLabel}
								</span>
								<span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-500">
									<Clock className="h-3.5 w-3.5 text-slate-400" />
									<span>Ends {formattedDate}</span>
								</span>
							</div>

							<h2
								title={camp.title}
								className="mt-3 line-clamp-2 break-words text-lg font-bold leading-snug text-slate-900"
							>
								{camp.title}
							</h2>
							<p
								title={publicPath}
								className="mt-1.5 truncate rounded-lg bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-500"
							>
								{publicPath}
							</p>
						</div>

						<div className="mt-5 border-t border-slate-100 pt-4">
							<div className="mb-4 flex items-center justify-between gap-2 text-xs font-medium text-slate-600">
								<span>
									Claimed:{" "}
									<strong className="font-mono text-slate-900">
										{camp.claimedCount ?? 0}/
										{camp.totalQuantity}
									</strong>
								</span>
								<span>
									Status:{" "}
									<strong className="font-mono text-[#059669]">
										{camp.status ?? "ACTIVE"}
									</strong>
								</span>
							</div>

							<div className="flex items-center gap-2">
								<button
									type="button"
									onClick={() => onCopyShareLink(camp.slug)}
									className="inline-flex min-h-[38px] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
								>
									{isCopied ? (
										<>
											<Check className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
											<span className="truncate text-[#047857]">
												Link Copied
											</span>
										</>
									) : (
										<>
											<Copy className="h-3.5 w-3.5 shrink-0 text-slate-500" />
											<span className="truncate">
												Copy Share Link
											</span>
										</>
									)}
								</button>

								<Link
									href={publicPath}
									target="_blank"
									className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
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
	);
}
