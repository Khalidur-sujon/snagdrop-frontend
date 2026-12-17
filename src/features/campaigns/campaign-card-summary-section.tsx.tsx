import { CheckCircle2, Clock, Ticket } from "lucide-react";
import { cn } from "@/lib/utils";

interface CampaignCardSummarySectionProps {
	merchantName: string;
	discountBadge: string;
	title: string;
	description: string;
	availabilityText: string;
	formattedExpiry: string;
	isClaimed?: boolean;
	claimedLabel?: string;
	unclaimedDividerLabel?: string;
	claimedDividerLabel?: string;
	className?: string;
}

export function CampaignCardSummarySection({
	merchantName,
	discountBadge,
	title,
	description,
	availabilityText,
	formattedExpiry,
	isClaimed = false,
	claimedLabel = "Claimed",
	unclaimedDividerLabel = "Instant Pass",
	claimedDividerLabel = "Your Voucher Code",
	className,
}: CampaignCardSummarySectionProps) {
	return (
		<div className={cn(className)}>
			{/* Merchant & Status Header */}
			<div className="flex flex-wrap items-start justify-between gap-3">
				<p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
					{merchantName}
				</p>

				{isClaimed ? (
					<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
						<CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
						{claimedLabel}
					</span>
				) : (
					<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#047857] ring-1 ring-inset ring-emerald-600/20">
						<span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
						{discountBadge}
					</span>
				)}
			</div>

			{/* Offer Title & Description */}
			<h1 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
				{title}
			</h1>
			<p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
				{description}
			</p>

			{/* Availability & Expiry Strip */}
			<div className="mt-6 flex flex-row items-stretch justify-between gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
				<div className="min-w-0 flex-1">
					<p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
						Availability
					</p>
					<p className="mt-1.5 truncate text-sm font-bold leading-5 text-slate-900 tabular-nums sm:text-base sm:leading-6">
						{availabilityText}
					</p>
				</div>

				<div className="w-px self-stretch border-l border-dashed border-slate-300" />

				<div className="min-w-0 flex-1">
					<p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
						Valid Until
					</p>
					<div className="mt-1.5 flex items-center gap-1.5 text-sm font-bold leading-5 text-slate-900 sm:text-base sm:leading-6">
						<Clock className="h-4 w-4 shrink-0 text-slate-400" />
						<span className="truncate">{formattedExpiry}</span>
					</div>
				</div>
			</div>

			{/* Perforated Ticket Divider */}
			<div className="relative my-6 flex items-center">
				<div className="h-px flex-1 border-t border-dashed border-slate-300" />
				<span className="mx-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
					<Ticket className="h-3.5 w-3.5 text-[#059669]" />
					{isClaimed ? claimedDividerLabel : unclaimedDividerLabel}
				</span>
				<div className="h-px flex-1 border-t border-dashed border-slate-300" />
			</div>
		</div>
	);
}
