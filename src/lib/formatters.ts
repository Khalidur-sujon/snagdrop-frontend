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
