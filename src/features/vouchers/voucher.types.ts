import { CampaignDiscountType } from "../campaigns";

export interface ClaimedVoucherData {
	code: string;
	claimedAt: string;
	expiresAt: string;
	status: "ACTIVE" | "REDEEMED";
	customerName?: string;
}

export interface ClaimVoucherPayload {
	campaignId: string;
	name: string;
	email: string;
	phone: string;
}

export interface ClaimVoucherResponse {
	code?: string;
	campaignTitle?: string;
	expiresAt?: string;
}

export interface VoucherSearchResponse {
	code: string;
	campaignTitle: string;
	discountType: CampaignDiscountType;
	discountValue: number;
	status: string;
	canRedeem: boolean;
}

export interface VoucherSearchParams {
	code?: string;
}

export interface LiveCustomerInfo {
	name: string;
	email: string;
	phone: string;
}

export interface RedeemVoucherPayload {
	code: string;
}

export interface RedeemVoucherResponse {
	code: string;
	status: string;
	redeemedAt?: string;
}
