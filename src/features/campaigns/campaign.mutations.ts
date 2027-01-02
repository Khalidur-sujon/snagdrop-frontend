import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	ActiveCampaignsSummary,
	Campaign,
	CampaignListResponse,
	CreateCampaignPayload,
	LiveCampaignData,
} from "./campaign.types";
import { campaignService } from "./campaign.service";

export const campaignKeys = {
	all: ["campaigns"] as const,
	lists: () => [...campaignKeys.all, "list"] as const,
	summary: () => [...campaignKeys.all, "summary"] as const,
	detail: (id: string) => [...campaignKeys.all, "detail", id] as const,
	publicBySlug: (slug: string) =>
		[...campaignKeys.all, "public", slug] as const,
};

export function useCampaignsQuery() {
	return useQuery<CampaignListResponse>({
		queryKey: campaignKeys.lists(),
		queryFn: async () => {
			const res = await campaignService.getAll();
			return res.data;
		},
	});
}

export function useActiveCampaignsSummary() {
	return useQuery({
		queryKey: campaignKeys.summary(),
		queryFn: async () => {
			const res = await campaignService.getSummary();
			return res.data;
		},
		select: (data) => ({
			totalCampaigns: data.totalActiveCampaigns,
			totalClaimed: data.totalClaimed,
			totalRedeemed: data.totalRedeemed,
		}),
		staleTime: 60 * 1000,
	});
}

export function usePublicCampaignBySlugQuery(slug: string) {
	return useQuery<LiveCampaignData>({
		queryKey: campaignKeys.publicBySlug(slug),
		queryFn: async () => {
			const res = await campaignService.getPublicCampaignBySlug(slug);
			return res.data;
		},
		enabled: Boolean(slug),
	});
}

export function useCreateCampaignMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		meta: { skipGlobalError: true },
		mutationFn: async (payload: CreateCampaignPayload) => {
			const res = await campaignService.create(payload);

			return {
				campaign: res.data,
				message: res.message,
			};
		},
		onSuccess: ({ campaign }) => {
			queryClient.invalidateQueries({ queryKey: campaignKeys.lists() });
			queryClient.invalidateQueries({ queryKey: campaignKeys.summary() });

			if (campaign?.id) {
				queryClient.invalidateQueries({
					queryKey: campaignKeys.detail(campaign.id),
				});
			}
			if (campaign?.slug) {
				queryClient.invalidateQueries({
					queryKey: campaignKeys.publicBySlug(campaign.slug),
				});
			}
		},
	});
}
