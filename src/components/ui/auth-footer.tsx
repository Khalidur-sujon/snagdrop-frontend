"use client";

import React from "react";
import Link from "next/link";
import { CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AuthFooterPromptProps {
	prompt?: React.ReactNode;
	actionLabel: string;
	href?: string;
	onActionClick?: () => void;
	external?: boolean;
	disabled?: boolean;
	className?: string;
}

export function AuthFooterPrompt({
	prompt,
	actionLabel,
	href,
	onActionClick,
	external = false,
	disabled = false,
	className,
}: AuthFooterPromptProps) {
	const actionClassName = cn(
		"font-bold text-emerald-600 transition-colors hover:text-emerald-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 rounded-xs",
		disabled && "pointer-events-none opacity-50",
	);

	function renderAction() {
		if (!actionLabel.trim()) return null;

		if (href) {
			if (external) {
				return (
					<a
						href={href}
						target="_blank"
						rel="noopener noreferrer"
						aria-disabled={disabled || undefined}
						tabIndex={disabled ? -1 : undefined}
						className={actionClassName}
					>
						{actionLabel}
					</a>
				);
			}

			return (
				<Link
					href={href}
					aria-disabled={disabled || undefined}
					tabIndex={disabled ? -1 : undefined}
					onClick={(e) => {
						if (disabled) {
							e.preventDefault();
						}
					}}
					className={actionClassName}
				>
					{actionLabel}
				</Link>
			);
		}

		if (onActionClick) {
			return (
				<button
					type="button"
					disabled={disabled}
					onClick={onActionClick}
					className={cn(actionClassName, "cursor-pointer")}
				>
					{actionLabel}
				</button>
			);
		}

		return <span className="font-bold text-slate-900">{actionLabel}</span>;
	}

	return (
		<CardFooter
			className={cn(
				"border-t border-slate-100 p-6 pt-5 text-center text-xs text-slate-600 sm:px-8",
				className,
			)}
		>
			<div className="flex w-full flex-wrap items-center justify-center gap-1.5">
				{prompt && <span>{prompt}</span>}
				{renderAction()}
			</div>
		</CardFooter>
	);
}
