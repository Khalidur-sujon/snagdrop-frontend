"use client";

import { Calendar, FileText, Hash, Percent, Tag } from "lucide-react";
import { AppModal } from "@/components/ui/app-modal";
import FormField, { type FormFieldOption } from "@/components/ui/form-field";
import { ActionButton } from "@/components/ui/action-button";
import { DialogFooter } from "@/components/ui/dialog";
import { CAMPAIGN_DISCOUNT_TYPES } from "./campaign.types";
import { useCreateCampaign } from "./use-create-campaign";

interface CreateCampaignModalProps {
	isOpen: boolean;
	onClose: () => void;
}

const DISCOUNT_TYPE_OPTIONS: FormFieldOption[] = CAMPAIGN_DISCOUNT_TYPES.map(
	(type) => ({
		value: type,
		label: type === "percentage" ? "Percentage (%)" : "Fixed Amount",
	}),
);

export function CreateCampaignModal({
	isOpen,
	onClose,
}: CreateCampaignModalProps) {
	const {
		register,
		handleFormSubmit,
		formError,
		clearFormError,
		isSubmitting,
		reset,
		formState: { errors },
	} = useCreateCampaign();

	function handleOpenChange(open: boolean) {
		if (!open) {
			if (isSubmitting) return;
			reset();
			clearFormError();
			onClose();
		}
	}

	return (
		<AppModal
			open={isOpen}
			onOpenChange={handleOpenChange}
			title="Create New Campaign"
			description="Set up offer title, discount rules, voucher supply, schedule, and optional details."
		>
			{formError && (
				<div
					role="alert"
					className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 sm:text-sm"
				>
					{formError}
				</div>
			)}

			<form
				onSubmit={handleFormSubmit}
				className="grid grid-cols-1 gap-4 sm:grid-cols-2"
				noValidate
			>
				<div className="sm:col-span-2">
					<FormField
						id="title"
						size="sm"
						label="Title"
						type="text"
						placeholder="25% OFF Weekend Latte"
						icon={<Tag className="h-4 w-4" />}
						registration={register("title", {
							onChange: clearFormError,
						})}
						error={errors.title}
					/>
				</div>

				<FormField
					id="discountType"
					size="sm"
					label="Discount Type"
					as="select"
					icon={<Percent className="h-4 w-4" />}
					options={DISCOUNT_TYPE_OPTIONS}
					registration={register("discountType", {
						onChange: clearFormError,
					})}
					error={errors.discountType}
				/>

				<div className="grid grid-cols-2 gap-3">
					<FormField
						id="discountValue"
						size="sm"
						label="Discount Value"
						type="number"
						min={1}
						step="any"
						inputClassName="font-mono"
						registration={register("discountValue", {
							onChange: clearFormError,
						})}
						error={errors.discountValue}
					/>

					<FormField
						id="totalQuantity"
						size="sm"
						label="Total Quantity"
						type="number"
						min={1}
						step={1}
						icon={<Hash className="h-4 w-4" />}
						inputClassName="font-mono"
						registration={register("totalQuantity", {
							onChange: clearFormError,
						})}
						error={errors.totalQuantity}
					/>
				</div>

				<FormField
					id="startsAt"
					size="sm"
					label="Starts At"
					type="datetime-local"
					icon={<Calendar className="h-4 w-4" />}
					registration={register("startsAt", {
						onChange: clearFormError,
					})}
					error={errors.startsAt}
				/>

				<FormField
					id="expiresAt"
					size="sm"
					label="Expires At"
					type="datetime-local"
					icon={<Calendar className="h-4 w-4" />}
					registration={register("expiresAt", {
						onChange: clearFormError,
					})}
					error={errors.expiresAt}
				/>

				<div className="sm:col-span-2">
					<FormField
						id="description"
						size="sm"
						label="Description"
						as="textarea"
						rows={3}
						placeholder="Optional terms, eligible menu items, or notes..."
						icon={<FileText className="h-4 w-4" />}
						registration={register("description", {
							onChange: clearFormError,
						})}
						error={errors.description}
					/>
				</div>

				<DialogFooter className="flex flex-col-reverse gap-3 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-end">
					<ActionButton
						type="button"
						size="sm"
						label="Cancel"
						variant="outlined"
						fullWidth={false}
						disabled={isSubmitting}
						onClick={() => handleOpenChange(false)}
						className="shrink-0 font-semibold"
					/>

					<ActionButton
						type="submit"
						size="sm"
						label={
							isSubmitting ? "Publishing..." : "Publish Campaign"
						}
						variant="primary"
						fullWidth={false}
						disabled={isSubmitting}
						className="shrink-0"
					/>
				</DialogFooter>
			</form>
		</AppModal>
	);
}
