import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import '../styles/MainLayout.css'

export default function MainLayout() {
	return (
		<div className="main-layout">
			<Header />
			
			<div className="layout-body">
				<Sidebar />
				
				<main className="main-content">
					<Outlet />
				</main>
			</div>
		</div>
	)
}