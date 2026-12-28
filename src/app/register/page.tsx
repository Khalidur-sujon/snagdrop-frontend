"use client";

import Link from "next/link";
import {
	ArrowLeft,
	Building2,
	Eye,
	EyeOff,
	Lock,
	Mail,
	Ticket,
	User,
} from "lucide-react";
import { useRegister } from "@/features/auth";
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
import { Navbar, NavbarActions, NavbarBrand } from "@/components/ui/navbar";

export default function RegisterPage() {
	const {
		register,
		handleFormSubmit,
		formError,
		clearFormError,
		showPassword,
		toggleShowPassword,
		isSubmitting,
		formState: { errors },
	} = useRegister();

	return (
		<div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900">
			{/* Top Bar */}
			<Navbar>
				<NavbarBrand />
			</Navbar>

			{/* Form Container */}
			<main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-3.5 py-6 sm:max-w-lg sm:px-6 sm:py-10 lg:py-12">
				<Card className="w-full rounded-2xl border-slate-200/90 bg-white shadow-lg shadow-slate-200/50 sm:rounded-3xl sm:shadow-xl">
					<CardHeader className="space-y-1.5 p-5 pb-3 sm:p-8 sm:pb-4">
						<p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 sm:text-xs">
							Get Started Free
						</p>
						<CardTitle className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
							Create merchant account
						</CardTitle>
						<CardDescription className="text-xs leading-relaxed text-slate-600 sm:text-sm">
							Launch shareable digital voucher deals for your
							store in seconds.
						</CardDescription>
					</CardHeader>

					<CardContent className="p-5 pt-2 sm:p-8 sm:pt-2">
						<form
							onSubmit={handleFormSubmit}
							onChange={clearFormError}
							className="space-y-3.5 sm:space-y-4"
							noValidate
						>
							{formError && (
								<div
									role="alert"
									className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 sm:text-sm"
								>
									{formError}
								</div>
							)}

							<FormField
								id="name"
								size="sm"
								label="Your Full Name"
								autoComplete="name"
								placeholder="Kasami Brewster"
								icon={<User className="h-4 w-4" />}
								registration={register("name")}
								error={errors.name}
							/>

							<FormField
								id="businessName"
								size="sm"
								label="Business / Store Name"
								autoComplete="organization"
								placeholder="Brew & Bean Roastery"
								icon={<Building2 className="h-4 w-4" />}
								registration={register("businessName")}
								error={errors.businessName}
							/>

							<FormField
								id="email"
								size="sm"
								label="Business Email"
								type="email"
								autoComplete="email"
								placeholder="merchant@store.com"
								icon={<Mail className="h-4 w-4" />}
								registration={register("email")}
								error={errors.email}
							/>

							<FormField
								id="password"
								size="sm"
								label="Password"
								type={showPassword ? "text" : "password"}
								autoComplete="new-password"
								placeholder="At least 8 characters"
								icon={<Lock className="h-4 w-4" />}
								registration={register("password")}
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
										className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:cursor-pointer hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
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
								size="sm"
								label="Create Merchant Account"
								disabled={isSubmitting}
								className="mt-2 sm:mt-3"
							/>
						</form>
					</CardContent>

					<AuthFooterPrompt
						prompt="Already have a merchant account?"
						actionLabel="Sign in"
						href="/login"
						disabled={isSubmitting}
						className="p-5 pt-4 sm:px-8 sm:py-6 sm:pt-5"
					/>
				</Card>
			</main>
		</div>
	);
}
