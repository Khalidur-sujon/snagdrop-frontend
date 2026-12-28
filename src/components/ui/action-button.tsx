"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ActionButtonSize = "sm" | "md" | "lg";
export type ActionButtonVariant =
	| "primary"
	| "secondary"
	| "outlined"
	| "destructive";

const SIZE_CLASSES: Record<ActionButtonSize, string> = {
	sm: "h-9 px-3.5 text-xs",
	md: "h-11 px-4 text-sm sm:h-12 sm:px-6 sm:text-[15px]",
	lg: "h-12 px-6 text-base sm:h-14 sm:px-8",
};

const VARIANT_CLASSES: Record<
	ActionButtonVariant,
	{
		enabled: string;
		disabled: string;
		focus: string;
		sheen?: string;
	}
> = {
	primary: {
		enabled:
			"cursor-pointer bg-emerald-600 text-white shadow-emerald-900/10 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-700/20 active:translate-y-0 active:scale-[0.985]",
		disabled: "border-slate-200 bg-slate-200 text-slate-500",
		focus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2",
		sheen: "via-white/20",
	},
	secondary: {
		enabled:
			"cursor-pointer bg-slate-100 text-slate-800 shadow-slate-900/5 hover:-translate-y-0.5 hover:bg-slate-200/90 hover:text-slate-900 hover:shadow-md active:translate-y-0 active:scale-[0.985]",
		disabled: "border-slate-200 bg-slate-200 text-slate-500",
		focus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/50 focus-visible:ring-offset-2",
		sheen: "via-white/40",
	},
	outlined: {
		enabled:
			"cursor-pointer border border-slate-200 bg-white text-slate-700 shadow-none hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 hover:shadow-xs active:translate-y-0 active:scale-[0.985]",
		disabled: "border-slate-200 bg-slate-200 text-slate-500",
		focus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 focus-visible:ring-offset-2",
		sheen: "via-slate-200/40",
	},
	destructive: {
		enabled:
			"cursor-pointer border border-rose-200/80 bg-rose-50/70 text-rose-700 shadow-none hover:border-rose-300 hover:bg-rose-100/90 hover:text-rose-800 active:bg-rose-200/80 active:scale-[0.985]",
		disabled: "border-rose-200/50 bg-rose-50/50 text-rose-400",
		focus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/30 focus-visible:ring-offset-2",
	},
};

interface ActionButtonProps {
	label: string;
	href?: string;
	variant?: ActionButtonVariant;
	disabled?: boolean;
	type?: "button" | "submit" | "reset";
	size?: ActionButtonSize;
	fullWidth?: boolean;
	icon?: React.ReactNode;
	iconPosition?: "left" | "right";
	onClick?: React.MouseEventHandler<HTMLButtonElement>;
	className?: string;
}

export function ActionButton({
	label,
	href,
	variant = "primary",
	disabled = false,
	type = "button",
	size = "md",
	fullWidth = true,
	icon,
	iconPosition = "left",
	onClick,
	className,
}: ActionButtonProps) {
	const styles = VARIANT_CLASSES[variant];

	const sharedClassName = cn(
		"group relative inline-flex items-center justify-center overflow-hidden rounded-lg font-bold shadow-sm transition-all duration-200 ease-out",
		SIZE_CLASSES[size],
		fullWidth ? "w-full" : "w-full sm:w-auto",
		disabled
			? cn(
					"pointer-events-none cursor-not-allowed select-none shadow-none",
					styles.disabled,
				)
			: styles.enabled,
		styles.focus,
		className,
	);

	const content = (
		<>
			{/* Subtle premium sheen on hover */}
			{!disabled && styles.sheen && (
				<span
					aria-hidden="true"
					className={cn(
						"pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full",
						styles.sheen,
					)}
				/>
			)}

			<span className="relative z-10 inline-flex items-center justify-center gap-2">
				{icon && iconPosition === "left" && (
					<span className="inline-flex shrink-0 items-center transition-transform duration-200 group-hover:-translate-x-0.5">
						{icon}
					</span>
				)}
				<span className="truncate">{label}</span>
				{icon && iconPosition === "right" && (
					<span className="inline-flex shrink-0 items-center transition-transform duration-200 group-hover:translate-x-0.5">
						{icon}
					</span>
				)}
			</span>
		</>
	);

	if (href) {
		if (disabled) {
			return (
				<span
					aria-disabled="true"
					role="link"
					tabIndex={-1}
					className={sharedClassName}
				>
					{content}
				</span>
			);
		}

		return (
			<Link href={href} className={sharedClassName}>
				{content}
			</Link>
		);
	}

	return (
		<Button
			type={type}
			disabled={disabled}
			onClick={onClick}
			className={sharedClassName}
		>
			{content}
		</Button>
	);
}
