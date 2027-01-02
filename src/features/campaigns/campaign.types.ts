export const CAMPAIGN_DISCOUNT_TYPES = ["percentage", "fixed"] as const;

export type CampaignDiscountType = (typeof CAMPAIGN_DISCOUNT_TYPES)[number];

export interface Campaign {
	id: string;
	slug: string;
	title: string;
	description: string | null;
	discountType: CampaignDiscountType;
	discountValue: number;
	totalQuantity: number;
	claimedCount: number;
	status: "active" | "expired" | "upcoming";
	remainingQuantity?: number;
	startsAt: string;
	expiresAt: string;
	createdAt?: string;
	updatedAt?: string;
}

export interface CreateCampaignPayload {
	title: string;
	description?: string | null;
	discountType: CampaignDiscountType;
	discountValue: number;
	totalQuantity: number;
	startsAt: string | Date;
	expiresAt: string | Date;
}

export interface LiveCampaignData {
	campaignId: string;
	merchantBusinessName: string;
	title: string;
	description: string;
	discountValue: number;
	discountType?: CampaignDiscountType;
	expiresAt: string;
	remainingVouchers: number;
	status: string;
	canClaim: boolean;
}

export type CreateCampaignResponse = Campaign;
export type CampaignListResponse = Campaign[];

export interface ActiveCampaignsSummary {
	totalActiveCampaigns: number;
	totalClaimed: number;
	totalRedeemed: number;
}
