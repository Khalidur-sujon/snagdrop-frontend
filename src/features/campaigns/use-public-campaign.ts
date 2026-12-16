"use client";

import { useMemo } from "react";
import { usePublicCampaignBySlugQuery } from "./campaign.mutations";

export function usePublicCampaign(slug: string) {
	const {
		data: campaign,
		isLoading,
		isFetching,
		isError,
		error,
		refetch,
	} = usePublicCampaignBySlugQuery(slug);

	const derived = useMemo(() => {
		if (!campaign) {
			return {
				remainingCount: 0,
				isSoldOut: false,
				isExpired: false,
				isNotStarted: false,
				isClaimable: false,
				discountLabel: "",
			};
		}

		const now = Date.now();
		const startsAtMs = campaign.startsAt
			? new Date(campaign.startsAt).getTime()
			: null;
		const expiresAtMs = campaign.expiresAt
			? new Date(campaign.expiresAt).getTime()
			: null;

		const claimedCount = campaign.claimedCount ?? 0;
		const remainingCount = Math.max(
			0,
			campaign.totalQuantity - claimedCount,
		);
		const isSoldOut = remainingCount === 0;
		const isExpired =
			expiresAtMs !== null &&
			!Number.isNaN(expiresAtMs) &&
			now > expiresAtMs;
		const isNotStarted =
			startsAtMs !== null &&
			!Number.isNaN(startsAtMs) &&
			now < startsAtMs;
		const isClaimable = !isSoldOut && !isExpired && !isNotStarted;

		const discountLabel =
			campaign.discountType === "percentage"
				? `${campaign.discountValue}% OFF`
				: `৳${campaign.discountValue} OFF`;

		return {
			remainingCount,
			isSoldOut,
			isExpired,
			isNotStarted,
			isClaimable,
			discountLabel,
		};
	}, [campaign]);

	return {
		campaign,
		...derived,
		isLoading,
		isFetching,
		isError,
		error,
		refetch,
	};
}
