import { useState } from 'react'

import './App.css'

const MOCK_PRODUCTS = [
  { id: '1', name: 'Màn hình iPad Pro M2', sku: 'IPD-M2-001', stock: 12, unit: 'Cái', status: 'Còn hàng' },
  { id: '2', name: 'Bàn phím Magic Keyboard', sku: 'KB-MAGIC-99', stock: 5, unit: 'Bộ', status: 'Sắp hết' },
  { id: '3', name: 'Bút Apple Pencil Gen 2', sku: 'PEN-G2-88', stock: 0, unit: 'Cây', status: 'Hết hàng' },
  { id: '4', name: 'Củ sạc 20W USB-C', sku: 'PWR-20W-VN', stock: 45, unit: 'Củ', status: 'Còn hàng' },
]

function App() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header cho iPad */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <span className="text-2xl"></span> Daikan
          </h1>
          <div className="flex gap-3">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium active:scale-95 transition-transform">
              + Nhập Kho
            </button>
            <button className="bg-slate-800 text-white px-4 py-2 rounded-lg font-medium active:scale-95 transition-transform">
              📷 Quét Mã
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {/* Thanh tìm kiếm */}
        <div className="mb-6">
          <input 
            type="text" 
            placeholder="Tìm tên sản phẩm hoặc mã SKU..." 
            className="w-full p-4 rounded-xl border border-slate-200 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Danh sách sản phẩm dạng Card (Dễ chạm trên iPad) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map(product => (
            <div key={product.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
                  <p className="text-sm text-slate-500 font-mono mt-1">{product.sku}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  product.status === 'Còn hàng' ? 'bg-green-100 text-green-700' : 
                  product.status === 'Sắp hết' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                }`}>
                  {product.status}
                </span>
              </div>
              
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Số lượng tồn</p>
                  <p className="text-3xl font-black text-slate-800">
                    {product.stock} <span className="text-sm font-normal text-slate-500">{product.unit}</span>
                  </p>
                </div>
                <button className="text-blue-600 font-bold p-2 active:bg-blue-50 rounded-lg transition-colors">
                  Chi tiết →
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Navigation Bar dưới cùng (Style Mobile/iPad App) */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-slate-200 px-6 py-3 flex justify-around items-center md:hidden">
         <div className="flex flex-col items-center text-blue-600">
            <span className="text-xl">🏠</span>
            <span className="text-[10px] font-bold">Tổng quan</span>
         </div>
         <div className="flex flex-col items-center text-slate-400">
            <span className="text-xl">📊</span>
            <span className="text-[10px] font-bold">Báo cáo</span>
         </div>
         <div className="flex flex-col items-center text-slate-400">
            <span className="text-xl">⚙️</span>
            <span className="text-[10px] font-bold">Cài đặt</span>
         </div>
      </nav>
    </div>
  )
}

export default App  
