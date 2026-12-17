export interface ClaimedVoucherData {
	code: string;
	claimedAt: string;
	expiresAt: string;
	status: "ACTIVE" | "REDEEMED";
	customerName?: string;
}
