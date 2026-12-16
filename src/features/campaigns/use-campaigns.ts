"use client";

import { useMemo } from "react";
import type { Campaign } from "./campaign.types";
import { useCampaignsQuery } from "./campaign.mutations";

function extractCampaigns(raw: unknown): Campaign[] {
	if (Array.isArray(raw)) return raw;
	if (raw && typeof raw === "object") {
		const record = raw as Record<string, unknown>;
		if (Array.isArray(record.items)) return record.items;
		if (Array.isArray(record.campaigns)) return record.campaigns;
		if (Array.isArray(record.data)) return record.data;
	}
	return [];
}

export function useCampaigns() {
	const { data, isLoading, isFetching, isError, error, refetch } =
		useCampaignsQuery();

	const campaigns = useMemo(() => extractCampaigns(data), [data]);

	const summary = useMemo(() => {
		const totalCampaigns = campaigns.length;
		const totalClaimed = campaigns.reduce(
			(sum, item) => sum + (item.claimedCount ?? 0),
			0,
		);
		const totalRedeemed = 20000;

		return {
			totalCampaigns,
			totalClaimed,
			totalRedeemed,
		};
	}, [campaigns]);

	return {
		campaigns,
		summary,
		isLoading,
		isFetching,
		isError,
		error,
		refetch,
	};
}
