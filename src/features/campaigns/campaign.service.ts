import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/endpoints";
import type { ApiResponse } from "@/types";
import {
	ActiveCampaignsSummary,
	Campaign,
	CampaignListResponse,
	CreateCampaignPayload,
	CreateCampaignResponse,
	LiveCampaignData,
} from "./campaign.types";

export const campaignService = {
	getPublicCampaignBySlug: async (
		slug: string,
	): Promise<ApiResponse<LiveCampaignData>> => {
		const res = await api.get<ApiResponse<LiveCampaignData>>(
			API_ENDPOINTS.CAMPAIGNS.PUBLIC_BY_SLUG(slug),
		);
		return res.data;
	},

	getAll: async (): Promise<ApiResponse<CampaignListResponse>> => {
		const res = await api.get<ApiResponse<CampaignListResponse>>(
			API_ENDPOINTS.CAMPAIGNS.LIST,
		);
		return res.data;
	},

	getSummary: async (): Promise<ApiResponse<ActiveCampaignsSummary>> => {
		const res = await api.get<ApiResponse<ActiveCampaignsSummary>>(
			API_ENDPOINTS.CAMPAIGNS.SUMMARY,
		);
		return res.data;
	},

	// getById: async (id: string): Promise<ApiResponse<Campaign>> => {
	// 	const res = await api.get<ApiResponse<Campaign>>(
	// 		API_ENDPOINTS.CAMPAIGNS.BY_ID(id),
	// 	);
	// 	return res.data;
	// },

	create: async (
		payload: CreateCampaignPayload,
	): Promise<ApiResponse<Campaign>> => {
		const res = await api.post<ApiResponse<CreateCampaignResponse>>(
			API_ENDPOINTS.CAMPAIGNS.CREATE,
			payload,
		);
		return res.data;
	},
};
