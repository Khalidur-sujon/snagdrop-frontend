import Link from "next/link";
import {
	ArrowRight,
	CheckCircle2,
	Clock,
	ShieldCheck,
	Smartphone,
	Sparkles,
	Ticket,
} from "lucide-react";

export default function Home() {
	return (
		<div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
			{/* Top Navbar */}
			<header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md">
				<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
					<Link
						href="/"
						className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900"
					>
						<span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#059669] text-white shadow-xs">
							<Ticket className="h-4 w-4" />
						</span>
						<span>SnagDrop</span>
					</Link>

					<nav className="flex items-center gap-2 sm:gap-3">
						<Link
							href="/login"
							className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-200/60 hover:text-slate-900"
						>
							Log in
						</Link>
						<Link
							href="/register"
							className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#059669] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:bg-[#047857] active:scale-[0.98]"
						>
							Start Free
						</Link>
					</nav>
				</div>
			</header>

			<main className="flex-1">
				{/* Hero Section */}
				<section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
					<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
						{/* Left Copy & CTA */}
						<div className="lg:col-span-7">
							<div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-[#047857]">
								<Sparkles className="h-3.5 w-3.5 text-[#059669]" />
								<span>
									Instant Digital Vouchers for Merchants
								</span>
							</div>

							<h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
								Turn promotional deals into{" "}
								<span className="text-[#059669]">
									instant digital vouchers.
								</span>
							</h1>

							<p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
								Create a discount campaign in seconds, share a
								single link with your audience, and verify
								unique voucher codes right at your counter
								without paper slips or app downloads.
							</p>

							<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
								<Link
									href="/register"
									className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#059669] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#047857] active:scale-[0.98]"
								>
									<span>Create Your First Campaign</span>
									<ArrowRight className="h-4 w-4" />
								</Link>

								<Link
									href="/campaigns/welcome-offer"
									className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98]"
								>
									See Customer Claim View
								</Link>
							</div>

							<div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
								<span className="inline-flex items-center gap-1.5">
									<CheckCircle2 className="h-4 w-4 text-[#059669]" />
									No app install for customers
								</span>
								<span className="inline-flex items-center gap-1.5">
									<CheckCircle2 className="h-4 w-4 text-[#059669]" />
									One-time code redemption
								</span>
							</div>
						</div>

						{/* Right Live Visual Proof: Ticket Card */}
						<div className="lg:col-span-5">
							<div className="mx-auto max-w-sm rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/60 transition-transform duration-200 hover:-translate-y-0.5">
								<div className="flex items-center justify-between gap-2">
									<div>
										<p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
											Merchant Offer
										</p>
										<h2 className="mt-0.5 text-base font-bold text-slate-900">
											Brew &amp; Bean Roastery
										</h2>
									</div>

									<span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
										<span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
										Valid
									</span>
								</div>

								<div className="mt-5 rounded-xl bg-emerald-50/70 p-4 ring-1 ring-inset ring-emerald-200/70">
									<p className="text-xs font-semibold uppercase tracking-wide text-[#047857]">
										Customer Reward
									</p>
									<p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
										20% OFF Any Artisanal Brew
									</p>
									<p className="mt-1 text-xs text-slate-600">
										Valid for dine-in and takeaway orders at
										the main counter.
									</p>
								</div>

								{/* Perforated Ticket Divider */}
								<div className="relative my-5 flex items-center">
									<div className="h-px flex-1 border-t border-dashed border-slate-300" />
									<span className="mx-3 text-[11px] font-medium uppercase tracking-widest text-slate-400">
										Voucher Pass
									</span>
									<div className="h-px flex-1 border-t border-dashed border-slate-300" />
								</div>

								<div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
									<p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
										Unique Redemption Code
									</p>
									<p className="mt-1 font-mono text-xl font-bold tracking-widest text-slate-900">
										SNAG-89X2
									</p>
								</div>

								<div className="mt-4 flex items-center justify-between text-xs text-slate-500">
									<span className="inline-flex items-center gap-1">
										<Clock className="h-3.5 w-3.5 text-slate-400" />
										Expires in 4 days
									</span>
									<span className="font-medium text-slate-700">
										142 / 200 claimed
									</span>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* How It Works (3 Simple Steps) */}
				<section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
					<div className="mx-auto max-w-6xl px-4 sm:px-6">
						<div className="max-w-xl">
							<p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
								How It Works
							</p>
							<h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
								From idea to counter redemption in three steps.
							</h2>
						</div>

						<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
							<div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6">
								<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 font-mono text-sm font-bold text-[#047857]">
									01
								</span>
								<h3 className="mt-4 text-lg font-bold text-slate-900">
									Create a Deal
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-slate-600">
									Set your offer title, discount details,
									total voucher supply, and expiry window from
									your merchant dashboard.
								</p>
							</div>

							<div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6">
								<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 font-mono text-sm font-bold text-[#047857]">
									02
								</span>
								<h3 className="mt-4 text-lg font-bold text-slate-900">
									Share One Link
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-slate-600">
									Drop your public campaign link on social
									posts, chats, or QR standees. Customers
									claim a code on their phone immediately.
								</p>
							</div>

							<div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6">
								<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 font-mono text-sm font-bold text-[#047857]">
									03
								</span>
								<h3 className="mt-4 text-lg font-bold text-slate-900">
									Verify &amp; Redeem
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-slate-600">
									Look up the customer&apos;s code at
									checkout, check its live status, and confirm
									redemption with a single click.
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* Core Value Pillars */}
				<section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
					<div className="max-w-xl">
						<p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
							Built for Real Counters
						</p>
						<h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
							Clear rules, zero friction for busy teams.
						</h2>
					</div>

					<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
						<div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#059669]">
								<ShieldCheck className="h-5 w-5" />
							</div>
							<h3 className="mt-4 text-base font-bold text-slate-900">
								Single-Use Protection
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-slate-600">
								Every claimed voucher is tracked reliably so
								once a code is redeemed, it cannot be reused or
								double-claimed.
							</p>
						</div>

						<div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#059669]">
								<Smartphone className="h-5 w-5" />
							</div>
							<h3 className="mt-4 text-base font-bold text-slate-900">
								Mobile-First Claim Flow
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-slate-600">
								Customers open your link in any mobile browser
								and get a clean, easy-to-read voucher pass
								without signing up or installing apps.
							</p>
						</div>

						<div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#059669]">
								<Ticket className="h-5 w-5" />
							</div>
							<h3 className="mt-4 text-base font-bold text-slate-900">
								Instant Status Clarity
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-slate-600">
								Staff immediately see whether a voucher is
								valid, already redeemed, or expired—cutting down
								awkward counter confusion.
							</p>
						</div>
					</div>
				</section>

				{/* Bottom Call-to-Action */}
				<section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
					<div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#064E3B] px-6 py-10 text-white shadow-md sm:flex-row sm:items-center sm:px-10 sm:py-12">
						<div>
							<h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
								Ready to run a cleaner promotion?
							</h2>
							<p className="mt-2 max-w-lg text-sm leading-relaxed text-emerald-100/90 sm:text-base">
								Set up your merchant account in minutes and
								launch your first shareable voucher campaign
								today.
							</p>
						</div>

						<Link
							href="/register"
							className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#064E3B] transition-all duration-150 hover:bg-emerald-50 active:scale-[0.98]"
						>
							<span>Get Started Free</span>
							<ArrowRight className="h-4 w-4" />
						</Link>
					</div>
				</section>
			</main>

			{/* Minimal Footer */}
			<footer className="border-t border-slate-200/80 bg-white py-6">
				<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
					<div className="flex items-center gap-2 font-semibold text-slate-700">
						<span className="h-2 w-2 rounded-full bg-[#059669]" />
						<span>SnagDrop</span>
					</div>
					<p>
						Digital voucher creation &amp; counter redemption for
						merchants.
					</p>
				</div>
			</footer>
		</div>
	);
}
