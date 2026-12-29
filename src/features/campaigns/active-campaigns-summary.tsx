// src/features/campaigns/active-campaigns-summary.tsx
"use client";

import React from "react";
import { ActiveCampaignsSummaryView } from "./active-campaigns-summary-view";

export function ActiveCampaignsSummary() {
	// const { data, isLoading, isError, refetch } = useActiveCampaignsSummary();

	const data = {
		totalCampaigns: 4,
		totalClaimed: 18,
		totalRedeemed: 20000,
	};
	const isLoading = false;
	const isError = false;
	const refetch = () => {};

	return (
		<ActiveCampaignsSummaryView
			data={data}
			isLoading={isLoading}
			isError={isError}
			onRetry={() => refetch()}
		/>
	);
}
