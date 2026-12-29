import { ArrowRight, CheckCircle2, Store } from "lucide-react";
import { ActionButton } from "@/components/ui/action-button";
import { CounterPassPreview } from "./counter-pass-preview";
import { PILLARS, STEPS } from "./landing.data";

export function HeroSection() {
	return (
		<section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
			<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
				<div className="lg:col-span-7">
					<div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-[#047857]">
						<Store className="h-3.5 w-3.5 text-[#059669]" />
						<span>For anyone selling from a page or counter</span>
					</div>

					<h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
						Share one deal link.{" "}
						<span className="text-[#059669]">
							Stop second claims.
						</span>
					</h1>

					<p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
						One screenshot can get sent to ten people. Paper coupons
						get lost. SnagDrop makes each deal link work once, so
						you or your team can tell in a second if it&apos;s still
						valid.
					</p>

					<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
						<ActionButton
							href="/register"
							label="Create Your First Campaign"
							variant="primary"
							size="md"
							fullWidth={false}
							icon={
								<ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
							}
							iconPosition="right"
							className="group min-h-11.5 bg-[#059669] px-6 font-semibold hover:bg-[#047857]"
						/>

						<ActionButton
							href="/campaigns/demo"
							label="Try a Customer Pass"
							variant="outlined"
							size="md"
							fullWidth={false}
							className="min-h-11.5 border-slate-300 px-5 font-semibold hover:border-slate-400"
						/>
					</div>

					<div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
						<span className="inline-flex items-center gap-1.5">
							<CheckCircle2 className="h-4 w-4 text-[#059669]" />
							Opens in any phone browser
						</span>
						<span className="inline-flex items-center gap-1.5">
							<CheckCircle2 className="h-4 w-4 text-[#059669]" />
							Stops working after first use
						</span>
					</div>
				</div>

				<div className="lg:col-span-5">
					<CounterPassPreview />
				</div>
			</div>
		</section>
	);
}

export function HowItWorksSection() {
	return (
		<section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="max-w-xl">
					<p className="text-xs font-bold tracking-wider text-[#059669] uppercase">
						How It Plays Out
					</p>
					<h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
						Set a cap. Drop the link. Close the loop.
					</h2>
				</div>

				<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
					{STEPS.map((item) => (
						<div
							key={item.step}
							className="group h-full rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition-all duration-300 hover:border-emerald-200 hover:bg-white hover:shadow-md hover:shadow-slate-200/50 motion-safe:hover:-translate-y-1"
						>
							<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 font-mono text-sm font-bold text-[#047857] transition-colors duration-200 group-hover:bg-[#059669] group-hover:text-white">
								{item.step}
							</span>
							<h3 className="mt-4 text-lg font-bold text-slate-900">
								{item.title}
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-slate-600">
								{item.body}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export function ValuePillarsSection() {
	return (
		<section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
			<div className="max-w-xl">
				<p className="text-xs font-bold tracking-wider text-[#059669] uppercase">
					Why Counters Stick With It
				</p>
				<h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
					No awkward checks at payment. Clearer deals.
				</h2>
			</div>

			<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
				{PILLARS.map((pillar) => {
					const Icon = pillar.icon;
					return (
						<div
							key={pillar.title}
							className="group h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all duration-300 hover:border-emerald-200/80 hover:shadow-md hover:shadow-slate-200/60 motion-safe:hover:-translate-y-1"
						>
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#059669] transition-transform duration-300 group-hover:scale-105 group-hover:bg-emerald-100/70">
								<Icon className="h-5 w-5" />
							</div>
							<h3 className="mt-4 text-base font-bold text-slate-900">
								{pillar.title}
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-slate-600">
								{pillar.body}
							</p>
						</div>
					);
				})}
			</div>
		</section>
	);
}

export function BottomCtaSection() {
	return (
		<section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pb-24">
			<div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#064E3B] px-6 py-10 text-white shadow-md transition-shadow duration-300 hover:shadow-xl sm:flex-row sm:items-center sm:px-10 sm:py-12">
				<div>
					<h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
						Try it once before your next busy day.
					</h2>
					<p className="mt-2 max-w-lg text-sm leading-relaxed text-emerald-100/90 sm:text-base">
						Make a free account, copy one deal link, and test
						marking a sample pass used in under a minute.
					</p>
				</div>

				<ActionButton
					href="/register"
					label="Get Started Free"
					variant="secondary"
					size="md"
					fullWidth={false}
					icon={<ArrowRight className="h-4 w-4" />}
					iconPosition="right"
					className="min-h-11.5 shrink-0 rounded-xl bg-white px-6 text-[#064E3B] hover:bg-emerald-50 hover:text-[#064E3B]"
				/>
			</div>
		</section>
	);
}
export function LandingFooter() {
	return (
		<footer className="border-t border-slate-200/80 bg-white py-6">
			<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
				<div className="flex items-center gap-2 font-semibold text-slate-700">
					<span className="h-2 w-2 rounded-full bg-[#059669]" />
					<span>SnagDrop</span>
				</div>
				<p>One time deal links for pages and counters.</p>
			</div>
		</footer>
	);
}
