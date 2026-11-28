import { NavLink } from "react-router-dom";
import {
	LayoutDashboard
} from 'lucide-react'

export default function Sidebar() {
	return (
		<aside className="sidebar">
			<p className="menu-title">メニュー</p>
			
			<nav>
				<NavLink to="/" end>
					<LayoutDashboard size={20} />
					ダッシュボード
				</NavLink>
			</nav>
		</aside>
	)
}