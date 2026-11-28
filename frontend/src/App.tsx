import {
	BrowserRouter,
	Routes,
	Route
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import DashboardPage from './pages/DashboardPage'
import './styles/App.css'

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path='/' element={<MainLayout />}>
					<Route index element={<DashboardPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	)
}

export default App