export function formatDiscountBadge(
	discountType?: string,
	discountValue?: number | null,
): string {
	const value =
		typeof discountValue === "number" && Number.isFinite(discountValue)
			? discountValue
			: 0;

	return discountType === "fixed" ? `৳${value} OFF` : `${value}% OFF`;
}

export function formatVoucherAvailability(
	remainingVouchers?: number | null,
): string {
	const hasRemainingNumber =
		typeof remainingVouchers === "number" &&
		Number.isFinite(remainingVouchers);

	const remaining = hasRemainingNumber ? Math.max(0, remainingVouchers) : 0;

	return remaining === 0 ? "0 vouchers left" : `${remaining} vouchers left`;
}

export function formatCampaignExpiry(expiresAt?: string | null): string {
	if (!expiresAt) return "Soon";

	const date = new Date(expiresAt);
	if (Number.isNaN(date.getTime())) return "Soon";

	return date.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

export function getStatusTextClass(status: string, canRedeem: boolean): string {
	if (canRedeem) return "font-semibold text-[#047857]";
	const upper = status.toUpperCase();
	if (upper.startsWith("REDEEMED") || upper.startsWith("PAUSED")) {
		return "font-semibold text-amber-800";
	}
	return "font-semibold text-red-700";
}
