"use client";

import React from "react";
import { ActiveCampaignsSummaryView } from "./active-campaigns-summary-view";
import { useActiveCampaignsSummary } from "./campaign.mutations";

export function ActiveCampaignsSummary() {
	const { data, isLoading, isError, refetch } = useActiveCampaignsSummary();

	console.log("data---->", data);

	return (
		<ActiveCampaignsSummaryView
			data={data}
			isLoading={isLoading}
			isError={isError}
			onRetry={() => refetch()}
		/>
	);
}
