import {
	Package,
	Tags,
	Warehouse,
	TriangleAlert,
	ClipboardList
} from 'lucide-react'

import SummaryCard from '../components/dashboard/SummaryCard'
import QuickCard from '../components/dashboard/QuickCard'
import '../styles/pages/DashboardPage.css'
import '../styles/components/SummaryCard.css'
import '../styles/components/QuickCard.css'
import '../styles/components/RecentCard.css'

export default function DashboardPage() {
	return (
		<div className='dashboard'>
			<div className='dashboard-heading'>
				<h1>ダッシュボード</h1>
				<p>在庫状況の概要</p>
			</div>
			<div className='summary-grid'>
			
				<SummaryCard
					title='登録商品数'
					value="-"
					icon={Package}
					color="#2563eb"
					backgroundColor='#dbeafe'
				/>
				
				<SummaryCard
					title='カテゴリ数'
					value="-"
					icon={Tags}
					color="#059669"
					backgroundColor='#d1fae5'
				/>
				
				<SummaryCard
					title='総在庫数'
					value="-"
					icon={Warehouse}
					color="#7c3aed"
					backgroundColor='#ede9fe'
				/>
				
				<SummaryCard
					title='在庫不足数'
					value="-"
					icon={TriangleAlert}
					color="#ea580c"
					backgroundColor='#ffedd5'
				/>
				
			</div>
			
			<div className='quick-actions'>
				<div className='quick-heading'>
					<h2>クイック操作</h2>
				</div>
				<div className='quick-grid'>
					<QuickCard 
						name="商品一覧"
						to="" 
					/>
					<QuickCard 
						name="カテゴリー覧"
						to="" 
					/>
					<QuickCard 
						name="在庫一覧" 
						to=""
					/>
				</div>
			</div>
			
			<section className='recent'>
				<h2>最近の入出庫履歴</h2>
				
				<table className='recent-table'>
					<thead>
						<tr>
					    	<th>商品名</th>
					        <th>種類</th>
					        <th>数</th>
					        <th>日付</th>
					    </tr>
					</thead>
					
					<tbody>
						<tr>
							<td colSpan={4}>
								<div className='empty-state'>
									<ClipboardList size={30} />
									<p>入出庫履歴はありません</p>
								</div>
							</td>
						</tr>
					</tbody>
				</table>
			</section>
		</div>
	)
}