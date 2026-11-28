import type { LucideIcon } from "lucide-react";

interface SummaryCardProps {
	title: string
	value: number | string
	icon: LucideIcon
	color: string
	backgroundColor: string
}

export default function SummaryCard(
	{
		title,
		value,
		icon: Icon,
		color,
		backgroundColor
	}: SummaryCardProps) {
		
		return (
			<div className="summary-card">
				<div className="summary-card-header">
					<span>{title}</span>
					
					<div className="summary-card-icon"
						 style={{ color, backgroundColor}}>
						 <Icon size={24} />
					</div>
				</div>
				
				<h1>{value}</h1>
			</div>
		)
	}