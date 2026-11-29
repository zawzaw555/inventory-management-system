import { Link } from 'react-router-dom'
interface QuickCardProps{
	name: string
	to: string
}

export default function QuickCard (
	{name,to}:QuickCardProps
) {
	return (
		<Link to={to} className='quick-card'>
			<p>{name}</p>
		</Link>
	)
}