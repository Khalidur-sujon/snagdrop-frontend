"use client";

import React from "react";
import type {
	FieldError,
	FieldErrorsImpl,
	Merge,
	UseFormRegisterReturn,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface FormFieldOption {
	label: string;
	value: string;
}

type FormFieldError =
	| FieldError
	| Merge<FieldError, FieldErrorsImpl<Record<string, unknown>>>;

export type FormFieldSize = "sm" | "md" | "lg" | "xl";

const SIZE_CLASSES: Record<FormFieldSize, string> = {
	sm: "h-9 px-3.5 text-xs",
	md: "h-11 px-4 text-sm sm:h-12 sm:px-6 sm:text-[15px]",
	lg: "h-12 px-6 text-base sm:h-14 sm:px-8",
	xl: "h-14 px-6 text-base sm:h-16 sm:px-8 sm:text-lg",
};

interface FormFieldProps {
	id: string;
	label: string;
	as?: "input" | "select" | "textarea";
	type?: React.HTMLInputTypeAttribute;
	placeholder?: string;
	autoComplete?: string;
	rows?: number;
	min?: number | string;
	max?: number | string;
	step?: number | string;
	size?: FormFieldSize;
	options?: FormFieldOption[];
	icon?: React.ReactNode;
	rightElement?: React.ReactNode;
	registration: UseFormRegisterReturn;
	error?: FormFieldError;
	inputClassName?: string;
}

function FormField({
	id,
	label,
	as = "input",
	type = "text",
	placeholder,
	autoComplete,
	rows = 3,
	min,
	max,
	step,
	size = "md",
	options = [],
	icon,
	rightElement,
	registration,
	error,
	inputClassName = "",
}: FormFieldProps) {
	const errorMessage =
		typeof error?.message === "string" ? error.message : undefined;

	const sharedClassName = `w-full rounded-xl border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-600 focus-visible:ring-emerald-500/20 ${
		SIZE_CLASSES[size]
	} ${icon ? "pl-10" : ""} ${rightElement ? "pr-10" : ""} ${
		as === "textarea" ? "h-auto py-3" : ""
	} ${inputClassName}`;

	return (
		<div className="space-y-1.5">
			<Label
				htmlFor={id}
				className="text-xs font-semibold uppercase tracking-wider text-slate-600"
			>
				{label}
			</Label>
			<div className="relative">
				{icon && (
					<span
						className={`pointer-events-none absolute left-3.5 text-slate-400 ${
							as === "textarea"
								? "top-3.5"
								: "top-1/2 -translate-y-1/2"
						}`}
					>
						{icon}
					</span>
				)}

				{as === "select" ? (
					<select
						id={id}
						aria-invalid={Boolean(error)}
						{...registration}
						className={`${sharedClassName} border transition-colors focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none`}
					>
						{options.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
					</select>
				) : as === "textarea" ? (
					<textarea
						id={id}
						rows={rows}
						placeholder={placeholder}
						aria-invalid={Boolean(error)}
						{...registration}
						className={`${sharedClassName} resize-none border  transition-colors focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none`}
					/>
				) : (
					<Input
						id={id}
						type={type}
						autoComplete={autoComplete}
						placeholder={placeholder}
						min={min}
						max={max}
						step={step}
						aria-invalid={Boolean(error)}
						{...registration}
						className={sharedClassName}
					/>
				)}

				{rightElement && (
					<div className="absolute top-1/2 right-3 -translate-y-1/2">
						{rightElement}
					</div>
				)}
			</div>
			{errorMessage && (
				<p className="text-xs font-medium text-red-600">
					{errorMessage}
				</p>
			)}
		</div>
	);
}

export default FormField;
