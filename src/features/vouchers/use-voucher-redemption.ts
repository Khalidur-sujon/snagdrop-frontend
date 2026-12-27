"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { formatDiscountBadge } from "@/lib/formatters";
import {
	useRedeemVoucherMutation,
	useSearchVoucherQuery,
} from "./voucher.mutations";
import type { VoucherSearchResponse } from "./voucher.types";
import type { RedeemedReceipt } from "./components/voucher-redeemed-receipt";

export interface FeedbackMessage {
	type: "success" | "error" | "warning";
	text: string;
	onRetry?: () => void;
}

function normalizeCode(raw: string): string {
	return raw
		.toUpperCase()
		.replace(/[^A-Z0-9-]/g, "")
		.trim();
}

function formatTimeLabel(date: Date): string {
	return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function extractStatus(err: unknown): number | undefined {
	if (axios.isAxiosError(err)) {
		return err.response?.status;
	}
	return undefined;
}

function extractErrorMessage(err: unknown, fallback: string): string {
	if (axios.isAxiosError(err)) {
		return err.response?.data?.message || fallback;
	}
	return fallback;
}

export function useVoucherRedemption() {
	const [searchedCode, setSearchedCode] = useState("");
	const [resetKey, setResetKey] = useState(0);
	const [receipt, setReceipt] = useState<RedeemedReceipt | null>(null);
	const [feedbackMessage, setFeedbackMessage] =
		useState<FeedbackMessage | null>(null);

	const searchQuery = useSearchVoucherQuery(searchedCode);
	const redeemMutation = useRedeemVoucherMutation();

	const voucher: VoucherSearchResponse | null =
		!receipt && searchQuery.data?.data
			? (searchQuery.data.data as VoucherSearchResponse)
			: null;

	const clearFeedback = () => {
		setFeedbackMessage((prev) => (prev ? null : prev));
	};

	function handleLookupSubmit(rawCode: string) {
		const cleanedCode = normalizeCode(rawCode);

		setFeedbackMessage(null);
		setReceipt(null);

		if (!cleanedCode) {
			setSearchedCode("");
			setFeedbackMessage({
				type: "error",
				text: "Please enter a voucher code to verify.",
			});
			return;
		}

		if (cleanedCode === searchedCode) {
			searchQuery.refetch();
			return;
		}

		setSearchedCode(cleanedCode);
	}

	function handleConfirmRedeem() {
		if (!voucher || !voucher.canRedeem || redeemMutation.isPending) return;

		setFeedbackMessage(null);
		redeemMutation.reset();

		const discountText = formatDiscountBadge(
			voucher.discountType,
			voucher.discountValue,
		);

		redeemMutation.mutate(
			{ code: voucher.code },
			{
				onSuccess: () => {
					setReceipt({
						code: voucher.code,
						campaignTitle: voucher.campaignTitle,
						discountText,
						redeemedAtLabel: formatTimeLabel(new Date()),
					});
					toast.success("Voucher redeemed successfully.");
				},
				onError: (err) => {
					const status = extractStatus(err);
					const message = extractErrorMessage(
						err,
						"Couldn't redeem voucher. Please check your connection and try again.",
					);

					if (status === 409) {
						setFeedbackMessage({
							type: "warning",
							text:
								err &&
								axios.isAxiosError(err) &&
								err.response?.data?.message
									? err.response.data.message
									: "This voucher was already redeemed earlier.",
						});
						searchQuery.refetch();
						return;
					}

					setFeedbackMessage({
						type: "error",
						text: message,
						onRetry: handleConfirmRedeem,
					});
				},
			},
		);
	}

	function handleReset() {
		setSearchedCode("");
		setResetKey((prev) => prev + 1);
		setReceipt(null);
		setFeedbackMessage(null);
		redeemMutation.reset();
	}

	let activeFeedback: FeedbackMessage | null = feedbackMessage;
	if (!activeFeedback && searchQuery.isError && !receipt) {
		const status = extractStatus(searchQuery.error);
		activeFeedback = {
			type: "error",
			text:
				status === 404
					? "Voucher code not found."
					: extractErrorMessage(
							searchQuery.error,
							"Network error. Please check your connection.",
						),
			onRetry:
				status === 404
					? undefined
					: () => {
							searchQuery.refetch();
						},
		};
	}

	return {
		resetKey,
		voucher,
		receipt,
		feedbackMessage: activeFeedback,
		clearFeedback,
		lookupLoading: searchQuery.isFetching,
		redeemLoading: redeemMutation.isPending,
		handleLookupSubmit,
		handleConfirmRedeem,
		handleReset,
	};
}
