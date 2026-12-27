import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/endpoints";
import type { ApiResponse } from "@/types";
import type {
	ClaimVoucherPayload,
	ClaimVoucherResponse,
	RedeemVoucherPayload,
	RedeemVoucherResponse,
	VoucherSearchResponse,
} from "./voucher.types";

export const voucherService = {
	claim: async (
		payload: ClaimVoucherPayload,
	): Promise<ApiResponse<ClaimVoucherResponse>> => {
		const res = await api.post<ApiResponse<ClaimVoucherResponse>>(
			API_ENDPOINTS.VOUCHERS.CLAIM,
			payload,
		);
		return res.data;
	},
	search: async (
		code: string,
	): Promise<ApiResponse<VoucherSearchResponse>> => {
		const res = await api.get<ApiResponse<VoucherSearchResponse>>(
			API_ENDPOINTS.VOUCHERS.SEARCH,
			{ params: { code } },
		);
		return res.data;
	},

	redeem: async (
		payload: RedeemVoucherPayload,
	): Promise<ApiResponse<RedeemVoucherResponse>> => {
		const res = await api.post<ApiResponse<RedeemVoucherResponse>>(
			API_ENDPOINTS.VOUCHERS.REDEEM,
			payload,
		);
		return res.data;
	},
};
