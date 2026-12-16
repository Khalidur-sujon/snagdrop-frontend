import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { getErrorMessage, type ApiError } from "@/lib/api";

/**
 * Maps backend validation field errors onto matching React Hook Form inputs.
 * Returns `true` if at least one allowed field received a server error.
 */
export function applyFieldErrors<TFieldValues extends FieldValues>(
	err: unknown,
	setError: UseFormSetError<TFieldValues>,
	allowedFields: readonly Path<TFieldValues>[],
): boolean {
	const apiErr = err as Partial<ApiError>;

	// Only field-level validation payloads contain mappable input errors
	if (
		apiErr.errorType !== "VALIDATION_ERROR" ||
		!apiErr.fieldErrors?.length
	) {
		return false;
	}

	// Restrict error injection to fields present in the current form schema
	const allowedSet = new Set<string>(allowedFields);
	let hasAppliedError = false;

	for (const item of apiErr.fieldErrors) {
		if (allowedSet.has(item.field)) {
			setError(item.field as Path<TFieldValues>, {
				type: "server",
				message: item.message,
			});
			hasAppliedError = true;
		}
	}

	return hasAppliedError;
}

/**
 * Applies field-level errors first; falls back to the form-level banner error
 * when no allowed input field matches the error payload.
 */
export function handleFormSubmitError<TFieldValues extends FieldValues>(
	err: unknown,
	setError: UseFormSetError<TFieldValues>,
	allowedFields: readonly Path<TFieldValues>[],
	setFormError: (message: string | null) => void,
) {
	// Stop here if errors are already shown inline under form fields
	if (applyFieldErrors(err, setError, allowedFields)) {
		return;
	}

	// Surface non-field, server, or unmapped errors in the top alert banner
	setFormError(getErrorMessage(err));
}
