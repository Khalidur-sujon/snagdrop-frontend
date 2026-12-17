"use client";

import { usePublicCampaignBySlugQuery } from "./campaign.mutations";

export function usePublicCampaign(slug: string) {
	const { data, isLoading, isFetching, isError, error, refetch } =
		usePublicCampaignBySlugQuery(slug);

	const campaign = data ?? null;

	return {
		campaign,
		isLoading,
		isFetching,
		isError,
		error,
		refetch,
	};
}
