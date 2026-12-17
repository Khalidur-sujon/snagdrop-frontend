import { useMutation, useQueryClient } from "@tanstack/react-query";
import { campaignKeys } from "../campaigns/campaign.mutations";
import { ClaimVoucherPayload } from "./voucher.types";
import { voucherService } from "./voucher.service";

export const voucherKeys = {
	all: ["vouchers"] as const,
	searches: () => [...voucherKeys.all, "search"] as const,
	byCode: (code: string) =>
		[...voucherKeys.searches(), code.trim().toUpperCase()] as const,
};

export function useClaimVoucherMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		meta: { skipGlobalError: true },
		mutationFn: async (payload: ClaimVoucherPayload) => {
			const res = await voucherService.claim(payload);

			return {
				data: res.data,
				message: res.message,
			};
		},
		onSuccess: (_result, variables) => {
			queryClient.invalidateQueries({ queryKey: voucherKeys.searches() });
			queryClient.invalidateQueries({ queryKey: campaignKeys.all });

			if (variables.campaignId) {
				queryClient.invalidateQueries({
					queryKey: campaignKeys.detail(variables.campaignId),
				});
			}
		},
	});
}
