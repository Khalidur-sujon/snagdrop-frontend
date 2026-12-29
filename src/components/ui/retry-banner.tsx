"use client";

import { AlertCircle, RotateCcw } from "lucide-react";
import { ActionButton } from "@/components/ui/action-button";

interface RetryBannerProps {
	message?: string;
	onRetry?: () => void;
	retryLabel?: string;
	isRetrying?: boolean;
	className?: string;
}

export function RetryBanner({
	message = "Something went wrong. Please try again.",
	onRetry,
	retryLabel = "Retry",
	isRetrying = false,
	className = "",
}: RetryBannerProps) {
	return (
		<div
			role="alert"
			className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50/60 px-5 py-4 text-sm text-red-700 ${className}`}
		>
			<div className="flex items-center gap-2.5">
				<AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
				<span>{message}</span>
			</div>

			{onRetry && (
				<ActionButton
					type="button"
					label={isRetrying ? "Retrying..." : retryLabel}
					variant="outlined"
					size="sm"
					fullWidth={false}
					disabled={isRetrying}
					icon={
						<RotateCcw
							className={`h-3.5 w-3.5 ${isRetrying ? "animate-spin" : ""}`}
						/>
					}
					onClick={onRetry}
					className="border-red-300 text-red-700 hover:bg-red-100/70"
				/>
			)}
		</div>
	);
}
