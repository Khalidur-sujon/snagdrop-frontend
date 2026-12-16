"use client";

import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Lock, Mail, Ticket } from "lucide-react";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import FormField from "@/components/ui/form-field";
import { ActionButton } from "@/components/ui/action-button";
import { AuthFooterPrompt } from "@/components/ui/auth-footer";
import { useLogin } from "@/features/auth/use-login";

export default function LoginPage() {
	const {
		register,
		handleFormSubmit,
		formError,
		clearFormError,
		showPassword,
		toggleShowPassword,
		isSubmitting,
		formState: { errors },
	} = useLogin();

	return (
		<div className="flex min-h-dvh flex-col overflow-x-hidden bg-slate-50 text-slate-900">
			{/* Top Bar */}
			<header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
				<div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-2 px-3 sm:h-16 sm:px-6 lg:px-8">
					<Link
						href="/"
						className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100/70 hover:text-slate-900 sm:gap-2 sm:px-2.5 sm:text-sm"
					>
						<ArrowLeft className="h-4 w-4 shrink-0" />
						<span className="whitespace-nowrap">Back to Home</span>
					</Link>

					<Link
						href="/"
						className="flex shrink-0 items-center gap-1.5 rounded-lg py-1 text-sm font-bold tracking-tight text-slate-900 transition-opacity hover:opacity-90 sm:gap-2 sm:text-base"
					>
						<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-xs sm:h-8 sm:w-8">
							<Ticket className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
						</span>
						<span className="whitespace-nowrap">SnagDrop</span>
					</Link>
				</div>
			</header>

			{/* Form Container */}
			<main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-3 py-4 sm:max-w-lg sm:px-6 sm:py-8 md:py-10 lg:py-12">
				<Card className="w-full rounded-2xl border-slate-200/90 bg-white shadow-md shadow-slate-200/50 sm:rounded-3xl sm:shadow-xl">
					<CardHeader className="space-y-1 p-4 pb-2.5 sm:space-y-1.5 sm:p-8 sm:pb-4">
						<p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 sm:text-xs">
							Merchant Portal
						</p>
						<CardTitle className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
							Welcome back
						</CardTitle>
						<CardDescription className="text-xs leading-relaxed text-slate-600 sm:text-sm">
							Sign in to manage campaigns and verify customer
							vouchers.
						</CardDescription>
					</CardHeader>

					<CardContent className="p-4 pt-1.5 sm:p-8 sm:pt-2">
						<form
							onSubmit={handleFormSubmit}
							className="space-y-3 sm:space-y-4"
							noValidate
						>
							{formError && (
								<div
									role="alert"
									className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 sm:px-3.5 sm:py-2.5 sm:text-sm"
								>
									{formError}
								</div>
							)}

							<FormField
								id="email"
								label="Business Email"
								type="email"
								autoComplete="email"
								placeholder="merchant@store.com"
								icon={<Mail className="h-4 w-4" />}
								registration={register("email", {
									onChange: clearFormError,
								})}
								error={errors.email}
							/>

							<FormField
								id="password"
								label="Password"
								type={showPassword ? "text" : "password"}
								autoComplete="current-password"
								placeholder="Enter your password"
								icon={<Lock className="h-4 w-4" />}
								registration={register("password", {
									onChange: clearFormError,
								})}
								error={errors.password}
								rightElement={
									<button
										type="button"
										onClick={toggleShowPassword}
										aria-label={
											showPassword
												? "Hide password"
												: "Show password"
										}
										className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:cursor-pointer hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 sm:h-8 sm:w-8"
									>
										{showPassword ? (
											<EyeOff className="h-4 w-4" />
										) : (
											<Eye className="h-4 w-4" />
										)}
									</button>
								}
							/>

							<ActionButton
								type="submit"
								label="Sign In"
								disabled={isSubmitting}
								className="mt-2 sm:mt-3"
							/>
						</form>
					</CardContent>

					<AuthFooterPrompt
						prompt="New to SnagDrop?"
						actionLabel="Create a merchant account"
						href="/register"
						disabled={isSubmitting}
						className="p-4 pt-3 sm:px-8 sm:py-6 sm:pt-5"
					/>
				</Card>
			</main>
		</div>
	);
}
