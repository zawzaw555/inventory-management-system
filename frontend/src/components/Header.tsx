import { Package, CircleUserRound } from 'lucide-react'

export default function Header() {
	return (
		<header className='header'>
			<div className='header-title'>
				<Package size={26} />
				<span>在庫管理システム</span>
			</div>
			
			<CircleUserRound size={26} />
		</header>
	)
}