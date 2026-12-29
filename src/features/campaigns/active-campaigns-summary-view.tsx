"use client";

import { RetryBanner } from "@/components/ui/retry-banner";

export interface ActiveCampaignsSummaryData {
	totalCampaigns: number;
	totalClaimed: number;
	totalRedeemed: number;
}

interface ActiveCampaignsSummaryViewProps {
	data?: ActiveCampaignsSummaryData;
	isLoading?: boolean;
	isError?: boolean;
	onRetry?: () => void;
}

export function ActiveCampaignsSummaryView({
	data,
	isLoading = false,
	isError = false,
	onRetry,
}: ActiveCampaignsSummaryViewProps) {
	if (isLoading) {
		return (
			<div
				role="status"
				aria-label="Loading campaign summary"
				className="grid grid-cols-1 gap-4 sm:grid-cols-3"
			>
				{[1, 2, 3].map((i) => (
					<div
						key={i}
						className="h-22 animate-pulse rounded-2xl border border-slate-200/90 bg-slate-100/70 p-5"
					/>
				))}
			</div>
		);
	}

	if (isError || !data) {
		return (
			<RetryBanner
				message="Could not load summary numbers."
				onRetry={onRetry}
			/>
		);
	}

	const stats = [
		{
			label: "Active Campaigns",
			value: data.totalCampaigns,
			valueClassName: "text-slate-900",
		},
		{
			label: "Total Claimed",
			value: data.totalClaimed,
			valueClassName: "text-slate-900",
		},
		{
			label: "Redeemed at Counter",
			value: data.totalRedeemed,
			valueClassName: "text-[#059669]",
		},
	];

	return (
		<section
			aria-label="Active campaigns summary"
			className="grid grid-cols-1 gap-4 sm:grid-cols-3"
		>
			{stats.map((stat) => (
				<div
					key={stat.label}
					className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs"
				>
					<p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
						{stat.label}
					</p>
					<p
						className={`mt-2 font-mono text-2xl font-extrabold ${stat.valueClassName}`}
					>
						{stat.value.toLocaleString()}
					</p>
				</div>
			))}
		</section>
	);
}
