"use client";

import React from "react";
import { AlertCircle, Ban, Ticket } from "lucide-react";
import FormField from "@/components/ui/form-field";
import { useClaimVoucher } from "./use-claim-voucher";
import type { ClaimedVoucherData, ClaimVoucherResponse } from "./voucher.types";
import { ActionButton } from "@/components/ui/action-button";

interface ClaimCustomerFormProps {
	campaignId: string;
	disabled: boolean;
	canClaim: boolean;
	onClaimed: (voucher: ClaimVoucherResponse) => void;
}

export function ClaimCustomerForm({
	campaignId,
	disabled,
	canClaim,
	onClaimed,
}: ClaimCustomerFormProps) {
	const {
		register,
		handleFormSubmit,
		formState: { errors },
		formError,
		clearFormError,
		isSubmitting,
	} = useClaimVoucher({
		campaignId,
		onSuccess: onClaimed,
	});

	const isDisabled = disabled || isSubmitting || !canClaim;

	const nameRegister = register("name");
	const emailRegister = register("email");
	const phoneRegister = register("phone");

	return (
		<form onSubmit={handleFormSubmit} noValidate>
			{formError && (
				<div className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
					<AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
					<span className="wrap-break-words">{formError}</span>
				</div>
			)}

			<fieldset
				disabled={isDisabled}
				className="mb-4 space-y-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 disabled:opacity-70"
			>
				<FormField
					id="live-customer-name"
					label="Full Name"
					type="text"
					autoComplete="name"
					placeholder="Your full name"
					registration={{
						...nameRegister,
						onChange: (e) => {
							clearFormError();
							return nameRegister.onChange(e);
						},
					}}
					error={errors.name}
				/>

				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
					<FormField
						id="live-customer-email"
						label="Email Address"
						type="email"
						autoComplete="email"
						placeholder="you@example.com"
						registration={{
							...emailRegister,
							onChange: (e) => {
								clearFormError();
								return emailRegister.onChange(e);
							},
						}}
						error={errors.email}
					/>

					<FormField
						id="live-customer-phone"
						label="Phone Number"
						type="tel"
						autoComplete="tel"
						placeholder="+880 1XXX-XXXXXX"
						registration={{
							...phoneRegister,
							onChange: (e) => {
								clearFormError();
								return phoneRegister.onChange(e);
							},
						}}
						error={errors.phone}
					/>
				</div>
			</fieldset>

			<ActionButton
				type="submit"
				disabled={isDisabled}
				label={
					isSubmitting
						? "Generating Voucher..."
						: !canClaim
							? "Unavailable to Claim"
							: "Claim Free Voucher"
				}
				icon={
					isSubmitting ? (
						<span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
					) : !canClaim ? (
						<Ban className="h-4 w-4" />
					) : (
						<Ticket className="h-5 w-5" />
					)
				}
			/>
		</form>
	);
}
